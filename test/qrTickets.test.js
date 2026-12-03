
import test from "node:test";
import assert from "node:assert/strict";

import {
  createQrTicket,
  verifyQrTicket,
} from "../src/auth/qrTickets.js";

const secret =
  "EventHub-test-QR-signing-secret-2026";

test("creates and verifies a valid QR ticket", () => {
  const ticket = createQrTicket(
    "booking-123",
    1,
    secret
  );

  const result = verifyQrTicket(ticket, secret);

  assert.deepEqual(result, {
    bookingId: "booking-123",
    ticketNumber: 1,
  });
});

test("creates separate QR tickets for multiple tickets in one booking", () => {
  const firstTicket = createQrTicket(
    "booking-123",
    1,
    secret
  );

  const secondTicket = createQrTicket(
    "booking-123",
    2,
    secret
  );

  assert.notEqual(firstTicket, secondTicket);

  assert.deepEqual(
    verifyQrTicket(firstTicket, secret),
    {
      bookingId: "booking-123",
      ticketNumber: 1,
    }
  );

  assert.deepEqual(
    verifyQrTicket(secondTicket, secret),
    {
      bookingId: "booking-123",
      ticketNumber: 2,
    }
  );
});

test("rejects a forged QR ticket", () => {
  const ticket = createQrTicket(
    "booking-123",
    1,
    secret
  );

  const forgedTicket = ticket + "tampered";

  assert.equal(
    verifyQrTicket(forgedTicket, secret),
    null
  );
});

test("rejects a ticket signed with the wrong secret", () => {
  const ticket = createQrTicket(
    "booking-123",
    1,
    secret
  );

  assert.equal(
    verifyQrTicket(
      ticket,
      "Another-test-signing-secret-2026"
    ),
    null
  );
});

test("rejects an invalid ticket format", () => {
  assert.equal(
    verifyQrTicket("this-is-not-a-valid-ticket", secret),
    null
  );
});

test("rejects an empty booking ID", () => {
  assert.throws(
    () => createQrTicket("", 1, secret),
    /valid booking ID/
  );
});

test("rejects an invalid ticket number", () => {
  for (const ticketNumber of [0, -1, 1.5, NaN]) {
    assert.throws(
      () => createQrTicket(
        "booking-123",
        ticketNumber,
        secret
      ),
      /positive integer/
    );
  }
});
