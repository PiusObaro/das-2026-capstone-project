# AI Usage Log — Event Ticketing and Booking Capstone

This log records how ChatGPT was used as a learning, implementation and debugging assistant throughout the nine Builds. The entries are retrospective summaries of the development process.

## Build 1 — Domain Core in the Terminal

### AI interaction record (retrospective)

**What I asked:**
I asked for help understanding and implementing the event ticketing domain, including events, ticket tiers, bookings, inventory rules and a FIFO waitlist.

**What came back:**
I received explanations and implementation guidance covering JavaScript modules, booking references, Map lookups, linked-list waitlists and the terminal demonstration.

**What was wrong:**
No specific incorrect AI output was recorded in my Build 1 notes. I still reviewed and tested the implementation.

**What I changed:**
I reviewed the domain logic, worked with the event and ticket inventory rules, implemented the waitlist behaviour and ran the terminal demonstration to verify booking, sold-out rejection and cancellation.

### Assistance used
ChatGPT helped me understand JavaScript modules, objects, functions, events, ticket tiers and bookings.

### Areas where assistance was used
- Implementing event and ticket inventory rules.
- Building a FIFO linked-list waitlist.
- Understanding booking references and Map lookups.
- Creating the terminal demonstration and benchmark.
- Troubleshooting syntax errors and terminal commands.

### Verification
The terminal demo ran successfully. It demonstrated ticket sales, a sold-out booking rejection, waitlist entries, cancellation and the next person in line.

Recorded benchmark results:
- Map.get(): 0.162 milliseconds.
- Array.find(): 298.328 milliseconds.

### Learning reflection
I learned how to organise JavaScript modules, manage ticket inventory, implement a FIFO queue and understand the performance difference between Map lookup and array searching.

---

## Build 2 — Event Search, Sorting and Backlog

### AI interaction record (retrospective)

**What I asked:**
I asked for help understanding event search, filtering, sorting and how to translate product requirements into user stories and acceptance criteria.

**What came back:**
I received explanations and guidance on search requirements, event data, sorting logic, backlog organisation and automated testing.

**What was wrong:**
No specific incorrect AI output was recorded in my Build 2 notes. The requirements still needed to be reviewed against the intended application behaviour.

**What I changed:**
I documented the product backlog in `docs/user-stories.md`, defined acceptance criteria and used the requirements to guide subsequent application development and testing.

### Assistance used
ChatGPT helped me understand event search, filtering, sorting, user stories and automated testing.

### Areas where assistance was used
- Understanding search and filtering requirements.
- Working with event data and sorting logic.
- Writing product backlog user stories.
- Defining acceptance criteria.
- Creating and troubleshooting automated tests.

### Verification
The project backlog was documented in `docs/user-stories.md`. The application and tests were developed further in subsequent Builds.

### Learning reflection
I learned how to translate user needs into software requirements, organise a product backlog and use automated tests to check application behaviour.

---

## Build 3 — Architecture, State Machine and Server Skeleton

### AI interaction record (retrospective)

**What I asked:**
I asked for help understanding the application architecture, the responsibilities of different modules, the booking lifecycle and how to create a basic Node.js server.

**What came back:**
I received explanations and implementation guidance on layered architecture, routes, services, domain rules, database responsibilities, HTTP responses and error handling.

**What was wrong:**
No specific incorrect AI output was recorded in my Build 3 notes. The architecture and server behaviour still needed to be tested.

**What I changed:**
I organised the application into separate responsibilities, developed the server skeleton and implemented and tested the health endpoint.

### Assistance used
ChatGPT helped me understand layered architecture, HTTP, server responsibilities and booking states.

### Areas where assistance was used
- Separating application responsibilities into modules.
- Understanding routes, services, domain rules and database responsibilities.
- Designing the booking lifecycle.
- Implementing and testing server health functionality.
- Understanding HTTP responses and error handling.

### Verification
The project developed a Node.js server with a health endpoint. Architecture and project documentation were maintained in the `docs` folder.

### Learning reflection
I learned why separating business rules from HTTP and database operations makes a project easier to understand, test and maintain.

---

## Build 4 — Working REST API

### AI interaction record (retrospective)

**What I asked:**
I asked for help developing a REST API to manage events, ticket tiers, publishing, bookings, payments and cancellations.

**What came back:**
I received guidance on API routes, HTTP methods, status codes, input validation and consistent error responses.

**What was wrong:**
No specific incorrect AI output was recorded in my Build 4 notes. The API behaviour needed to be checked through tests.

**What I changed:**
I implemented and reviewed the API operations, documented examples in `docs/api-examples.md` and developed API-level tests to verify the endpoints and error handling.

### Assistance used
ChatGPT helped me develop and troubleshoot the REST API for the event ticketing application.

### Areas where assistance was used
- Creating API routes for events and ticket tiers.
- Implementing event publishing and booking operations.
- Handling payment and cancellation workflows.
- Understanding HTTP methods and status codes.
- Standardising API error responses.
- Writing API tests and troubleshooting failures.

### Verification
API examples were documented in `docs/api-examples.md`. API-level tests were developed and expanded during subsequent Builds.

### Learning reflection
I learned how frontend applications communicate with backend servers through HTTP requests and how API validation and consistent error responses improve reliability.

---

## Build 5 — SQLite and Inventory Protection

### AI interaction record (retrospective)

**What I asked:**
I asked for help understanding SQLite database operations, table relationships, parameterised SQL queries and how to prevent ticket overselling.

**What came back:**
I received explanations and implementation guidance on database design, SQL queries, transactions and protecting ticket inventory during bookings.

**What was wrong:**
Database and booking behaviour required further testing to identify possible failures and inventory problems.

**What I changed:**
I developed the SQLite persistence layer, reviewed database operations and used automated tests to check booking and inventory behaviour.

### Assistance used
ChatGPT helped me understand SQLite, database operations and the prevention of ticket overselling.

### Areas where assistance was used
- Storing application data in SQLite.
- Designing database tables and relationships.
- Using parameterised SQL queries.
- Understanding transactions and inventory protection.
- Troubleshooting database and booking test failures.

### Verification
The application was developed to use SQLite for persistent storage. Automated tests were expanded to verify booking and inventory behaviour.

### Learning reflection
I learned how databases preserve application data and why inventory updates must be protected against competing booking requests.

---

## Build 6 — Frontend Development

### AI interaction record (retrospective)

**What I asked:**
I asked for help building the React frontend, creating interactive components and connecting the user interface to the backend API.

**What came back:**
I received guidance on React components, forms, frontend API requests, loading and error states, Vite and Material UI.

**What was wrong:**
Some component placement and variable-reference errors caused rendering problems during development.

**What I changed:**
I inspected browser errors, corrected component placement and variable references, connected frontend requests to backend endpoints and verified the application through production builds.

### Assistance used
ChatGPT helped me develop the frontend and connect the user interface to the application functionality.

### Areas where assistance was used
- Building the event browsing interface.
- Creating forms and interactive components.
- Connecting frontend requests to backend API endpoints.
- Understanding loading and error states.
- Troubleshooting frontend and Vite build errors.
- Migrating the interface to Material UI.

### Errors and corrections
During frontend development, some component placement and variable-reference errors caused rendering problems. I used the browser errors and terminal output to locate and correct them.

### Verification
The frontend was built using React, Vite and Material UI. Production builds were successfully completed during development.

### Learning reflection
I learned how to build reusable React components, connect a frontend to an API and use browser and terminal errors to debug interface problems.

---

## Build 7 — Authentication, Roles and Connected Application

### AI interaction record (retrospective)

**What I asked:**
I asked for help implementing user registration, login, secure password storage, authentication tokens and role-based access for attendees, organizers and staff.

**What came back:**
I received guidance on password hashing with scrypt, signed authentication tokens, authorization checks and connecting frontend dashboards to backend endpoints.

**What was wrong:**
Authentication, authorization and API test failures required further investigation during integration.

**What I changed:**
I reviewed and corrected the authentication and API logic, implemented role restrictions and used automated tests to verify access control and user permissions.

### Assistance used
ChatGPT helped me implement user authentication, role-based access and frontend integration.

### Areas where assistance was used
- Implementing signup and login.
- Hashing passwords securely using scrypt.
- Creating and verifying signed authentication tokens.
- Implementing attendee, organizer and staff roles.
- Protecting routes and restricting access to user data.
- Connecting dashboard features to backend endpoints.

### Errors and corrections
During API development, test failures and authentication issues were investigated using terminal output and automated tests. Corrections were made to the relevant authentication and API logic.

### Verification
The application supports attendee, organizer and staff roles. Authentication and authorization tests were included in the test suite.

### Learning reflection
I learned the difference between authentication and authorization, how passwords should be stored and why users must only access information permitted by their roles.

---

## Build 8 — Refunds, Waitlist and Booking Expiry

### AI interaction record (retrospective)

**What I asked:**
I asked for help implementing booking cancellations, refund calculations, waitlist processing and automatic expiry of unpaid bookings.

**What came back:**
I received explanations and implementation guidance on refund rules, ticket inventory release, waitlist states, timed offers and booking expiry.

**What was wrong:**
Booking and API test failures revealed areas that needed further investigation, particularly cancellation, inventory updates and repeated operations.

**What I changed:**
I reviewed the affected routes and database operations, corrected the implementation and expanded automated tests to cover refund boundaries, waitlist behaviour and repeated operations.

### Assistance used
ChatGPT helped me implement booking cancellation, refund rules, waitlist processing and unpaid booking expiry.

### Areas where assistance was used
- Implementing refund calculations based on event dates.
- Handling paid booking cancellations.
- Releasing ticket inventory after cancellation.
- Managing waitlist states and timed offers.
- Expiring unpaid bookings after 15 minutes.
- Writing tests for boundary cases and repeated operations.

### Errors and corrections
Booking and API test failures were investigated by examining the affected routes, database operations and test output. The implementation was corrected and the test suite expanded.

### Verification
The refund policy implemented was:
- 100% refund at least 10 days before the event.
- 50% refund 3–9 days before the event.
- 0% refund less than 3 days before the event.

Waitlist and booking-expiry functionality was also implemented and tested.

### Learning reflection
I learned how business rules affect booking workflows, why boundary cases matter and how automated tests help prevent errors in cancellation and refund processing.

---

## Build 9 — QR Check-in, CI and Security

### AI interaction record (retrospective)

**What I asked:**
I asked for help implementing signed QR tickets, staff event assignments, ticket check-in, security protections and automated CI.

**What came back:**
I received guidance on HMAC-SHA256 signatures, QR ticket verification, database constraints, staff permissions, rate limiting and GitHub Actions.

**What was wrong:**
During development, repeated ticket scans needed additional database protection. The login rate-limit test also revealed that the login route was using the signup counter. A QR display component was initially placed in the wrong part of the React interface.

**What I changed:**
I added database checks and constraints to reject duplicate check-ins, corrected the login rate-limit counter, moved the QR component to the correct booking section and verified the corrections with automated tests.

### Assistance used
ChatGPT was used as a learning, implementation and debugging assistant while completing the security and ticket check-in features.

### Areas where assistance was used
- Understanding signed QR tickets using HMAC-SHA256.
- Implementing QR ticket creation and signature verification.
- Adding database tables for staff-event assignments and ticket check-ins.
- Implementing staff account creation and event assignment.
- Developing the staff ticket check-in API.
- Preventing forged QR tickets and repeated ticket scans.
- Adding HTTP security headers.
- Implementing rate limiting for login and signup endpoints.
- Creating a GitHub Actions workflow.
- Troubleshooting API test failures.

### Errors and corrections
- A repeated ticket scan required additional protection. Database checks and constraints were used to reject tickets that had already been checked in.
- The login rate-limit test initially failed because the login route was using the signup counter. The route was corrected to use a separate login counter.
- A QR display component was initially placed in the wrong part of the React interface, causing a `ReferenceError` because it referenced a booking variable outside its scope. I used the browser error and code inspection to move it to the correct booking section.
- API and test files were checked again after corrections.

### Verification
The following checks were completed:
- QR ticket creation and verification tests.
- Forged QR ticket rejection.
- Duplicate check-in rejection.
- Staff role and event assignment checks.
- Security headers verified through the `/health` endpoint.
- Login rate limiting tested, including rejection of the 11th request.
- Full test suite: 46 passed, 0 failed.
- Frontend production build completed successfully.
- GitHub Actions workflow created to run tests and build the frontend on pushes and pull requests.

### Learning reflection
I learned how digital signatures help prevent forged tickets, how database constraints can prevent duplicate check-ins, how staff permissions protect event entry and how automated workflows help maintain software quality.

---
## Additional Benchmark Verification — Final PDF Review

### What I asked
I asked ChatGPT to compare the benchmark script with the original capstone PDF and verify whether the required experiment had been completed.

### What came back
The PDF required testing 100,000 bookings with 500 lookups, then doubling the number of bookings and running the benchmark again.

### What was wrong and what I changed
The earlier benchmark used 5,000 bookings and 2,000 lookups. I updated `scripts/benchmark-lookup.js` to use 100,000 bookings and 500 lookups. I then repeated the experiment with 200,000 bookings.

### Verification results

| Booking count | Map.get() | Array.find() |
|---|---:|---:|
| 100,000 | 0.249 ms | 4,741.849 ms |
| 200,000 | 0.126 ms | 8,096.028 ms |

The results showed that Map lookup remained below one millisecond, while Array.find() took longer with the larger booking collection. Timings can vary between runs.

### Learning reflection
I learned how to compare Map lookup with array searching using larger datasets, how lookup performance changes as data grows, and why choosing appropriate data structures matters.

## Overall Reflection

Throughout the nine Builds, I used ChatGPT as a learning and debugging assistant. I did not rely only on generated code: I used terminal commands, inspected errors, ran automated tests and corrected implementation problems.

The project helped me develop practical experience with JavaScript, Node.js, SQLite, React, REST APIs, authentication, testing, Git, GitHub and continuous integration.

My biggest lesson was that building software involves more than writing code. It requires understanding requirements, testing assumptions, investigating failures and verifying that corrections work.