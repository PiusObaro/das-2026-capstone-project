# EventHub — Event Ticketing and Booking System

**A full-stack event ticketing platform for organizers, attendees and event staff.**

EventHub allows organizers to publish events, attendees to book tickets, and assigned staff to verify tickets at event entrances using signed QR tickets.

## Project Overview

EventHub was developed as a nine-build software development capstone project. It demonstrates event management, ticket booking, inventory control, refunds, waitlists, authentication, authorization, QR ticket verification and automated testing.

The application uses simulated payments. No real money is transferred.

## Main Features

### 1. User Authentication and Roles
- User registration and login.
- Secure password handling.
- Token-based authentication.
- Role-based access control for attendees, organizers and staff.

### 2. Event Management
- Organizers can create and manage events.
- Create ticket tiers and set ticket prices and capacities.
- Publish events.
- View bookings for their own events.

### 3. Ticket Booking
- Attendees can browse available events and book tickets.
- Ticket inventory is updated when bookings are made.
- Prevents overselling when tickets are no longer available.
- Payments are simulated.

### 4. Refunds and Cancellations
- Attendees can cancel eligible bookings.
- Refund amounts depend on the time remaining before the event.
- Booking cancellation and ticket inventory updates are protected against repeated processing.

### 5. Waitlist Management
- Attendees can join a waitlist when a ticket tier is sold out.
- Available tickets are offered in waiting-list order.
- Offers have an expiry period.

### 6. QR Tickets and Staff Check-in
- Confirmed, paid bookings receive signed QR tickets.
- QR tickets use HMAC-SHA256 signatures.
- Assigned staff can enter or paste a QR ticket token into the check-in form.
- Invalid, forged, cancelled, refunded and previously checked-in tickets are rejected.

### 7. Security and Testing
- Secure password hashing.
- Authentication and authorization checks.
- Rate limiting for login and signup.
- HTTP security headers.
- Automated tests using Node.js's built-in test runner.
- GitHub Actions continuous integration.

## User Roles

| Role | Responsibilities |
|---|---|
| Attendee | Browse events, book tickets, make simulated payments, cancel bookings, request refunds, join waitlists and view tickets. |
| Organizer | Create events, manage ticket tiers, publish events, view bookings and assign staff. |
| Staff | Check in valid tickets for events assigned to them. |

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 19 |
| UI Components | Material UI (MUI) 9 |
| Frontend Development Server | Vite 8 |
| Backend | Node.js |
| Database | SQLite |
| QR Code Generation | qrcode.react |
| Authentication | Signed tokens and password hashing |
| Testing | Node.js built-in test runner |
| Version Control | Git and GitHub |
| CI | GitHub Actions |

## Requirements

- Node.js v22.13.0 or higher.
- npm.
- Git.
- A Windows, macOS or Linux development environment.

Check your Node.js version:

```cmd
node --version
```

## Installation

Clone the repository:

```cmd
git clone https://github.com/PiusObaro/das-2026-capstone-project.git
```

Enter the project folder:

```cmd
cd das-2026-capstone-project
```

Install dependencies:

```cmd
npm ci
```

## Environment Configuration

The backend requires two environment variables:

- `TOKEN_SECRET`
- `QR_SIGNING_SECRET`

Both must contain independent secret values of at least 32 bytes.

Create a `.env` file in the project root:

```text
TOKEN_SECRET=your_private_random_token_secret
QR_SIGNING_SECRET=your_private_random_qr_secret
```

Replace the example values with independently generated random secrets.

**Important:** Never commit `.env` to GitHub or share its contents. The file is excluded through `.gitignore`.

### Loading environment variables on Windows CMD

In the backend terminal, run:

```cmd
for /f "usebackq delims=" %A in (".env") do @set "%A"
```

These variables must be loaded again in a fresh CMD session before starting the backend.

## Running the Application

### Start the backend

In the first CMD window:

```cmd
npm start
```

The backend runs at:

```text
http://localhost:3000
```

### Start the frontend

Open a second CMD window and enter the project folder.

Run:

```cmd
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Open the frontend address in your browser to use EventHub.

### Health Check

The backend health endpoint is:

```text
http://localhost:3000/health
```

A successful response is:

```json
{"status":"ok"}
```

## Project Commands

| Command | Purpose |
|---|---|
| `npm start` | Start the backend server. |
| `npm run dev` | Start the frontend development server. |
| `npm test` | Run automated tests. |
| `npm run build` | Generate the production frontend build. |
| `npm run demo` | Run the event booking demonstration. |
| `npm run benchmark` | Compare Map lookup and array search performance. |

## Benchmark Experiment

The benchmark compares `Map.get()` and `Array.find()` using a larger booking collection.

The completed experiment used:

- 100,000 bookings and 500 lookups per method.
- 200,000 bookings and 500 lookups per method.

The measured results showed that `Map.get()` was substantially faster than `Array.find()` for the tested lookups.

Run the experiment with:

```cmd
npm run benchmark
```

## Automated Testing

Run the test suite with:

```cmd
npm test
```

The completed project test suite passed **46 tests with zero failures** during final verification of the GitHub `main` branch.

## Documentation

Additional project documentation is available in the `docs` folder:

- `docs/milestones.md` — development milestones.
- `docs/user-stories.md` — user stories and acceptance criteria.
- `docs/ai-log.md` — AI assistance, corrections, verification and learning reflections.

## Project Development

EventHub was developed through nine Build milestones using Git and GitHub.

Work was completed on development branches and integrated into `main` through pull requests.

The project demonstrates practical application of software development concepts, including modular architecture, API development, database management, authentication, authorization, automated testing, performance benchmarking and continuous integration.

## Author

**Pius Obaro Martins**
Junior Software Developer

GitHub: [PiusObaro](https://github.com/PiusObaro)