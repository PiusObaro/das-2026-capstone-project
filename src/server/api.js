import { DomainError } from "../domain/errors.js";
import { openDatabase } from "../db/database.js";
import { createSqliteEventService } from "../services/sqliteEventService.js";
import { createUserService } from "../services/userService.js";
import { verifyToken } from "../auth/tokens.js";
import {
  createQrTicket,
  verifyQrTicket,
} from "../auth/qrTickets.js";
import { newId } from "../domain/ids.js";


const db = openDatabase();
const service = createSqliteEventService(db);

const tokenSecret = process.env.TOKEN_SECRET;
const qrSigningSecret = process.env.QR_SIGNING_SECRET;

if (!tokenSecret || Buffer.byteLength(tokenSecret) < 32) {
  throw new Error("TOKEN_SECRET must be at least 32 bytes.");
}

const userService = createUserService(db, tokenSecret);
// Build 9: Basic in-memory API rate limiter.
const rateLimitStore = new Map();

function enforceRateLimit(req, route, limit = 10) {
  const windowMs = 15 * 60 * 1000;
  const now = Date.now();

  const ipAddress = req.socket.remoteAddress || "unknown";
  const key = `${ipAddress}:${route}`;

  let record = rateLimitStore.get(key);

  if (!record || now - record.startTime >= windowMs) {
    record = {
      count: 0,
      startTime: now,
    };
  }

  record.count += 1;
  rateLimitStore.set(key, record);

  if (record.count > limit) {
    throw new DomainError(
      "Too many requests. Please try again later.",
      "RATE_LIMITED"
    );
  }
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  let raw = "";

  for await (const chunk of req) {
    raw += chunk.toString();

    if (raw.length > 1_000_000) {
      throw new DomainError("Request body is too large.", "VALIDATION");
    }
  }

  if (!raw.trim()) return {};

  try {
    return JSON.parse(raw);
  } catch {
    throw new DomainError("Request body must contain valid JSON.", "VALIDATION");
  }
}

function eventResponse(event) {
  return {
    id: event.id,
    title: event.name,
    city: event.city,
    venue: event.venue,
    date: event.date,
    published: event.published,
    tiers: Array.from(event.tiers.values()),
  };
}

function errorStatus(code) {
  if (code === "VALIDATION") return 400;
  if (code === "UNAUTHORIZED") return 401;
  if (code === "FORBIDDEN") return 403;
  if (code === "NOT_FOUND") return 404;
  if (code === "METHOD_NOT_ALLOWED") return 405;
  if (code === "RATE_LIMITED") return 429;

  if (
    code === "CONFLICT" ||
    code === "SOLD_OUT" ||
    code === "INVALID_STATE"
  ) {
    return 409;
  }

  return 500;
}

function methodNotAllowed() {
  throw new DomainError("Method not allowed for this endpoint.", "METHOD_NOT_ALLOWED");
}


function authenticate(req) {
  const authorization = req.headers.authorization;

  if (
    typeof authorization !== "string" ||
    !authorization.startsWith("Bearer ")
  ) {
    throw new DomainError(
      "Authentication required.",
      "UNAUTHORIZED"
    );
  }

  const token = authorization.slice(7);
  const user = verifyToken(token, tokenSecret);

  if (!user) {
    throw new DomainError(
      "Invalid or expired token.",
      "UNAUTHORIZED"
    );
  }

  return user;
}

function requireRole(user, role) {
  if (user.role !== role) {
    throw new DomainError(
      `Only ${role}s can access this endpoint.`,
      "FORBIDDEN"
    );
  }
}

function requireEventOwner(eventId, user) {
  const event = db.prepare(`
    SELECT organizer_id
    FROM events
    WHERE id = ?
  `).get(eventId);

  if (!event) {
    throw new DomainError(
      "Event not found.",
      "NOT_FOUND"
    );
  }

  if (
    user.role !== "organizer" ||
    event.organizer_id !== user.sub
  ) {
    throw new DomainError(
      "You are not allowed to manage this event.",
      "FORBIDDEN"
    );
  }
}

export async function handleApiRequest(req, res) {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname !== "/api" && !url.pathname.startsWith("/api/")) {
    return false;
  }

  try {
    const { pathname, searchParams } = url;
        let match;
        // User signup
    if (
      pathname === "/api/auth/signup" &&
      req.method === "POST"
    ) {
      enforceRateLimit(req, "signup");

      const body = await readJson(req);
      const result = await userService.signup(body);

      return sendJson(res, 201, result);
    }

    // User login
    if (
      pathname === "/api/auth/login" &&
      req.method === "POST"
    ) {
      enforceRateLimit(req, "login");

      const body = await readJson(req);
      const result = await userService.login(body);

      return sendJson(res, 200, result);
    }
    if (pathname === "/api/events") {
      if (req.method === "POST") {
  const user = authenticate(req);

  if (user.role !== "organizer") {
    throw new DomainError(
      "Only organizers can create events.",
      "FORBIDDEN"
    );
  }

  const body = await readJson(req);

  const event = service.createEvent({
    ...body,
    organizerId: user.sub,
  });

  return sendJson(res, 201, {
    event: eventResponse(event),
  });
}

      if (req.method === "GET") {
        const criteria = {};

        for (const key of ["q", "city", "from", "to"]) {
          if (searchParams.has(key)) {
            criteria[key] = searchParams.get(key);
          }
        }

        if (searchParams.has("maxPriceCents")) {
          const value = searchParams.get("maxPriceCents");

          if (!/^\d+$/.test(value)) {
            throw new DomainError(
              "maxPriceCents must be a non-negative whole number.",
              "VALIDATION"
            );
          }

          criteria.maxPriceCents = Number(value);
        }

        if (searchParams.has("onlyAvailable")) {
          const value = searchParams.get("onlyAvailable");

          if (value !== "true" && value !== "false") {
            throw new DomainError(
              "onlyAvailable must be true or false.",
              "VALIDATION"
            );
          }

          criteria.onlyAvailable = value === "true";
        }

        const events = service.search(
          criteria,
          searchParams.get("sort") || "date"
        );

        return sendJson(res, 200, { events });
      }

      methodNotAllowed();
    }
    
        // Get events belonging to the logged-in organizer.
if (pathname === "/api/my-events") {
  if (req.method !== "GET") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "organizer");

  const events = service.getOrganizerEvents(user.sub);

  return sendJson(res, 200, { events });
}
    
// Get bookings for events belonging to the logged-in organizer.
if (pathname === "/api/organizer-bookings") {
  if (req.method !== "GET") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "organizer");

  const bookings = service.getOrganizerBookings(user.sub);

  return sendJson(res, 200, { bookings });
}

       // Add a ticket tier to an event (organizer only)
       // Get tickets belonging to the logged-in attendee.

if (pathname === "/api/my-tickets") {
  if (req.method !== "GET") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const bookings = service.getAttendeeBookings(user.sub);

  for (const booking of bookings) {
    booking.qrTickets = [];

    if (
      booking.status === "CONFIRMED" &&
      booking.paymentStatus === "PAID"
    ) {
      if (
        !qrSigningSecret ||
        Buffer.byteLength(qrSigningSecret) < 32
      ) {
        throw new DomainError(
          "QR signing is not configured correctly.",
          "INTERNAL"
        );
      }

      booking.qrTickets = Array.from(
        { length: booking.quantity },
        (_, index) => {
          const ticketNumber = index + 1;

          return {
            ticketNumber,
            qrTicket: createQrTicket(
              booking.id,
              ticketNumber,
              qrSigningSecret
            ),
          };
        }
      );
    }
  }

  return sendJson(res, 200, { bookings });
}

  // Pay for multiple bookings together.
if (pathname === "/api/booking-batches/pay") {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const body = await readJson(req);

  const bookings = service.payBookings(
    body.references,
    user.sub
  );

  return sendJson(res, 200, { bookings });
}

// Staff check-in: verify and record an individual ticket.
if (pathname === "/api/staff/check-in") {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "staff");

  if (
    !qrSigningSecret ||
    Buffer.byteLength(qrSigningSecret) < 32
  ) {
    throw new DomainError(
      "QR signing is not configured correctly.",
      "INTERNAL"
    );
  }

  const body = await readJson(req);

  const ticket = verifyQrTicket(
    body.qrTicket,
    qrSigningSecret
  );

  if (!ticket) {
    throw new DomainError(
      "Invalid or forged QR ticket.",
      "VALIDATION"
    );
  }

  const booking = db.prepare(`
    SELECT
      bookings.id,
      bookings.quantity,
      bookings.status,
      bookings.payment_status,
      events.id AS event_id,
      events.name AS event_name
    FROM bookings
    JOIN tiers ON bookings.tier_id = tiers.id
    JOIN events ON tiers.event_id = events.id
    WHERE bookings.id = ?
  `).get(ticket.bookingId);

  if (!booking) {
    throw new DomainError(
      "Booking not found.",
      "NOT_FOUND"
    );
  }

  if (ticket.ticketNumber > booking.quantity) {
    throw new DomainError(
      "Ticket number is invalid for this booking.",
      "VALIDATION"
    );
  }

  if (
    booking.status !== "CONFIRMED" ||
    booking.payment_status !== "PAID"
  ) {
    throw new DomainError(
      "Only confirmed and paid tickets can be checked in.",
      "INVALID_STATE"
    );
  }

  const assignment = db.prepare(`
    SELECT id
    FROM staff_event_assignments
    WHERE staff_id = ? AND event_id = ?
  `).get(user.sub, booking.event_id);

  if (!assignment) {
    throw new DomainError(
      "You are not assigned to this event.",
      "FORBIDDEN"
    );
  }

    // Reject tickets that have already been checked in.
  const existingCheckIn = db.prepare(`
    SELECT id
    FROM ticket_checkins
    WHERE booking_id = ? AND ticket_number = ?
  `).get(booking.id, ticket.ticketNumber);

  if (existingCheckIn) {
    throw new DomainError(
      "This ticket has already been checked in.",
      "CONFLICT"
    );
  }

  try {
    db.prepare(`
      INSERT INTO ticket_checkins (
        id, booking_id, ticket_number, staff_id
      )
      VALUES (?, ?, ?, ?)
    `).run(
      newId(),
      booking.id,
      ticket.ticketNumber,
      user.sub
    );
  } catch (error) {
    if (
      error.code === "SQLITE_CONSTRAINT_UNIQUE" ||
      error.code === "SQLITE_CONSTRAINT_PRIMARYKEY"
    ) {
      throw new DomainError(
        "This ticket has already been checked in.",
        "CONFLICT"
      );
    }

    throw error;
  }

  return sendJson(res, 200, {
    message: "Ticket checked in successfully.",
    eventName: booking.event_name,
    bookingId: booking.id,
    ticketNumber: ticket.ticketNumber,
    checkedIn: true,
  });
}

// Pay for multiple bookings together.


    match = pathname.match(/^\/api\/bookings\/([^/]+)\/pay$/);

if (match) {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const booking = await service.payBooking(
    decodeURIComponent(match[1]),
    user.sub
  );

  return sendJson(res, 200, { booking });
}
   // Add a ticket tier to an event (organizer only)
match = pathname.match(/^\/api\/events\/([^/]+)\/tiers$/);

if (match) {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  const eventId = decodeURIComponent(match[1]);

  requireEventOwner(eventId, user);

  const body = await readJson(req);
  const tier = service.addTier(eventId, body);

  return sendJson(res, 201, { tier });
} 

      // Assign a staff member to an event (organizer only).
match = pathname.match(/^\/api\/events\/([^/]+)\/staff$/);

if (match) {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  const eventId = decodeURIComponent(match[1]);

  requireEventOwner(eventId, user);

  const body = await readJson(req);

  const staff = await userService.createStaff(body);

  const assignmentId = newId();
  db.prepare(`
    INSERT INTO staff_event_assignments (
      id, staff_id, event_id, assigned_by
    )
    VALUES (?, ?, ?, ?)
  `).run(
    assignmentId,
    staff.id,
    eventId,
    user.sub
  );

  return sendJson(res, 201, {
    message: "Staff member assigned successfully.",
    staff,
    eventId,
  });
}

        // Publish an event (organizer only)
    match = pathname.match(/^\/api\/events\/([^/]+)\/publish$/);

    if (match) {
      if (req.method !== "POST") methodNotAllowed();

      const user = authenticate(req);
      const eventId = decodeURIComponent(match[1]);

      requireEventOwner(eventId, user);

      const event = service.publishEvent(eventId);

      return sendJson(res, 200, {
        event: eventResponse(event),
      });
    }

    // Create multiple ticket bookings for one event.
match = pathname.match(/^\/api\/events\/([^/]+)\/bookings$/);

if (match) {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const body = await readJson(req);

  const bookings = service.createBookings(
    decodeURIComponent(match[1]),
    body.items,
    body.customerName || user.name,
    user.sub
  );

  return sendJson(res, 201, { bookings });
}

    // Create a booking (attendee only)
   match = pathname.match(/^\/api\/tiers\/([^/]+)\/bookings$/);

if (match) {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const body = await readJson(req);

  const booking = service.createBooking(
    decodeURIComponent(match[1]),
    body.customerName || user.name,
    body.quantity ?? 1,
    user.sub
  );

  return sendJson(res, 201, { booking });
}

// Cancel multiple unpaid bookings together.
if (pathname === "/api/booking-batches/cancel") {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const body = await readJson(req);

  const bookings = service.cancelBookings(
    body.references,
    user.sub
  );

  return sendJson(res, 200, { bookings });
}

   match = pathname.match(/^\/api\/bookings\/([^/]+)\/cancel$/);

if (match) {
  if (req.method !== "POST") methodNotAllowed();

  const user = authenticate(req);
  requireRole(user, "attendee");

  const booking = service.cancelUnpaidBooking(
    decodeURIComponent(match[1]),
    user.sub
  );

  return sendJson(res, 200, { booking });
}


    // Join the waitlist for a sold-out ticket tier.
    match = pathname.match(/^\/api\/tiers\/([^/]+)\/waitlist$/);

    if (match) {
      if (req.method !== "POST") methodNotAllowed();

      const user = authenticate(req);
      requireRole(user, "attendee");

      const body = await readJson(req);

      const entry = service.joinWaitlist(
        decodeURIComponent(match[1]),
        body.customerName || user.name,
        body.quantity ?? 1,
        user.sub
      );

      return sendJson(res, 201, { entry });
    }

    // Get waitlist entries and offers for the logged-in attendee.
    if (pathname === "/api/my-waitlist") {
      if (req.method !== "GET") methodNotAllowed();

      const user = authenticate(req);
      requireRole(user, "attendee");

      const entries = service.getAttendeeWaitlist(user.sub);

      return sendJson(res, 200, { entries });
    }

    // Accept a waitlist offer.
    match = pathname.match(/^\/api\/waitlist\/([^/]+)\/accept$/);

    if (match) {
      if (req.method !== "POST") methodNotAllowed();

      const user = authenticate(req);
      requireRole(user, "attendee");

      const booking = service.acceptWaitlistOffer(
        decodeURIComponent(match[1]),
        user.sub
      );

      return sendJson(res, 201, { booking });
    }


    throw new DomainError("API endpoint not found.", "NOT_FOUND");
     } catch (error) {

    const knownError =
      error instanceof DomainError ||
      error instanceof TypeError;

    const code = knownError ? error.code || "VALIDATION" : "INTERNAL";
    const message = knownError
      ? error.message
      : "An unexpected server error occurred.";

    return sendJson(res, errorStatus(code), {
      error: { code, message },
    });
  }
}

// Publish an event.
export function publishEvent(eventId, token) {
  return apiRequest(`/events/${eventId}/publish`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get bookings belonging to the logged-in organizer.
export function getOrganizerBookings(token) {
  return apiRequest("/organizer-bookings", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Add a ticket tier to an event.
export function addTicketTier(eventId, tierDetails, token) {
  return apiRequest(`/events/${eventId}/tiers`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(tierDetails),
  });
}
