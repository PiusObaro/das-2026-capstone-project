
import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";

const TICKET_VERSION = "EH2";

// Ensure the signing secret is strong enough.
function validateSecret(secret) {
  if (
    typeof secret !== "string" ||
    Buffer.byteLength(secret) < 32
  ) {
    throw new Error(
      "QR_SIGNING_SECRET must be at least 32 bytes."
    );
  }
}

// Create a SHA-256 signature for the ticket payload.
function sign(payload, secret) {
  return createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
}

// Generate a unique signed ticket.
export function createQrTicket(
  bookingId,
  ticketNumber,
  secret
) {
  validateSecret(secret);

  if (
    typeof bookingId !== "string" ||
    !bookingId.trim()
  ) {
    throw new Error("A valid booking ID is required.");
  }

  if (
    !Number.isSafeInteger(ticketNumber) ||
    ticketNumber < 1
  ) {
    throw new Error(
      "Ticket number must be a positive integer."
    );
  }

  const payload = Buffer
    .from(JSON.stringify({
      version: TICKET_VERSION,
      bookingId,
      ticketNumber,
    }))
    .toString("base64url");

  const signature = sign(payload, secret);

  return `${TICKET_VERSION}.${payload}.${signature}`;
}

// Verify a signed ticket before allowing check-in.
export function verifyQrTicket(ticket, secret) {
  validateSecret(secret);

  if (typeof ticket !== "string") {
    return null;
  }

  const parts = ticket.split(".");

  if (parts.length !== 3) {
    return null;
  }

  const [version, payload, signature] = parts;

  if (
    version !== TICKET_VERSION ||
    !payload ||
    !signature
  ) {
    return null;
  }

  const expectedSignature = sign(payload, secret);

  const actualBuffer = Buffer.from(
    signature,
    "base64url"
  );

  const expectedBuffer = Buffer.from(
    expectedSignature,
    "base64url"
  );

  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    if (
      decoded.version !== TICKET_VERSION ||
      typeof decoded.bookingId !== "string" ||
      !decoded.bookingId.trim() ||
      !Number.isSafeInteger(decoded.ticketNumber) ||
      decoded.ticketNumber < 1
    ) {
      return null;
    }

    return {
      bookingId: decoded.bookingId,
      ticketNumber: decoded.ticketNumber,
    };
  } catch {
    return null;
  }
}
