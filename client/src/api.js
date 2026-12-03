
const API_BASE_URL = "/api";

// Reusable function for communicating with the backend.
async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
  const errorMessage =
    typeof data.message === "string"
      ? data.message
      : typeof data.error === "string"
        ? data.error
        : typeof data.error?.message === "string"
          ? data.error.message
          : "Something went wrong.";

  throw new Error(errorMessage);
}

  return data;
}

// Get all published events.
export function getEvents() {
  return apiRequest("/events");
}

// Register a new user.
export function signup(userDetails) {
  return apiRequest("/auth/signup", {
    method: "POST",
    body: JSON.stringify(userDetails),
  });
}

// Log in an existing user.
export function login(credentials) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

// Create a ticket booking.
export function createBooking(tierId, quantity, token, customerName) {
  return apiRequest(`/tiers/${encodeURIComponent(tierId)}/bookings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      quantity,
      customerName,
    }),
  });
}

// Pay for an existing booking.
export function payBooking(reference, token) {
  return apiRequest(
    `/bookings/${encodeURIComponent(reference)}/pay`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}


// Get bookings belonging to the logged-in attendee.
export function getMyTickets(token) {
  return apiRequest("/my-tickets", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get events belonging to the logged-in organizer.
export function getMyEvents(token) {
  return apiRequest("/my-events", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Create a new event.
export function createEvent(eventDetails, token) {
  return apiRequest("/events", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(eventDetails),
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


// Assign a staff member to an organizer's event.
export function assignStaff(eventId, staffDetails, token) {
  return apiRequest(
    `/events/${encodeURIComponent(eventId)}/staff`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(staffDetails),
    }
  );
}

// Check in a ticket using its signed QR ticket content.
export function checkInTicket(qrTicket, token) {
  return apiRequest("/staff/check-in", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ qrTicket }),
  });
}
