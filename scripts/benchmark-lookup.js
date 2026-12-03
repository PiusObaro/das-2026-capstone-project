import { performance } from "node:perf_hooks";

import {
  createStore,
  createEvent,
  addTier,
  bookTickets
} from "../src/domain/inventory.js";

// Number of bookings and lookups required by the PDF.
const BOOKINGS = 200_000;
const LOOKUPS = 500;

const store = createStore();

const event = createEvent(store, {
  name: "Benchmark Test Event",
  city: "Lagos",
  venue: "Benchmark Venue",
  date: "2026-12-15"
});

const tier = addTier(store, event.id, {
  name: "Regular",
  priceCents: 5000,
  capacity: BOOKINGS
});

const bookings = [];

console.log(`Creating ${BOOKINGS.toLocaleString()} bookings...`);

for (let i = 1; i <= BOOKINGS; i++) {
  const booking = bookTickets(
    store,
    tier.id,
    `Customer ${i}`,
    1
  );

  bookings.push(booking);
}

// Select 500 bookings to look up.
const targets = bookings.slice(-LOOKUPS);

console.log("Bookings created:", bookings.length);
console.log("Lookups per method:", LOOKUPS);

// Test Map.get()
const mapStart = performance.now();

for (const booking of targets) {
  store.bookingsByReference.get(booking.reference);
}

const mapEnd = performance.now();

// Test Array.find()
const arrayStart = performance.now();

for (const booking of targets) {
  bookings.find(
    (item) => item.reference === booking.reference
  );
}

const arrayEnd = performance.now();

const mapTime = mapEnd - mapStart;
const arrayTime = arrayEnd - arrayStart;

console.log("\n=== LOOKUP BENCHMARK RESULTS ===");
console.log(`Map.get(): ${mapTime.toFixed(3)} milliseconds`);
console.log(`Array.find(): ${arrayTime.toFixed(3)} milliseconds`);

if (mapTime < arrayTime) {
  console.log("\nMap.get() was faster in this test.");
} else {
  console.log("\nArray.find() was faster in this test.");
}

console.log("\nNote: timings vary between computers and runs.");