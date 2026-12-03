# AI Usage Log — Build 1

## Assistance used
ChatGPT was used as a learning and debugging assistant while implementing the event ticketing system.

## Areas where assistance was used
- Understanding JavaScript modules and project structure.
- Implementing events, ticket tiers, bookings, and cancellations.
- Building a FIFO linked-list waitlist.
- Creating the terminal demo and lookup benchmark.
- Troubleshooting syntax errors and terminal commands.
- Understanding the difference between `Map.get()` and `Array.find()`.

## Verification
The terminal demo ran successfully and displayed ticket sales, a refused sold-out booking, waitlist entries, a cancellation, and the next person in line.

The benchmark completed with these recorded results:
- Map.get(): 0.162 milliseconds
- Array.find(): 298.328 milliseconds

## Learning reflection
I learned how to organise JavaScript modules, manage ticket inventory, implement a FIFO queue, use a Map for booking lookup, and test a project from the terminal.

I will review and understand the code before submitting it.

# AI Usage Log — Build 9

## Assistance used

ChatGPT was used as a learning, implementation and debugging assistant while completing the security and ticket check-in features.

## Areas where assistance was used

- Understanding how signed QR tickets work using HMAC-SHA256.
- Implementing QR ticket creation and signature verification.
- Adding database tables for staff-event assignments and ticket check-ins.
- Implementing staff account creation and event assignment.
- Developing the staff ticket check-in API.
- Preventing forged QR tickets and repeated ticket scans.
- Adding HTTP security headers to server responses.
- Implementing rate limiting for login and signup endpoints.
- Creating a GitHub Actions workflow for automated testing and frontend builds.
- Troubleshooting API test failures and correcting the login rate-limit counter.

## Errors and corrections

- A repeated ticket scan initially required additional handling. A database lookup was added to reject tickets that had already been checked in.
- The rate-limit test initially failed because the login route was using the signup counter. The route was corrected to use a separate login counter.
- The API and test files were checked again after these corrections.

## Verification

The following checks were completed:

- QR ticket creation and verification tests.
- Staff check-in and duplicate-scan rejection tests.
- Forged QR ticket rejection.
- Attendee check-in access rejection.
- Security headers verified through the `/health` endpoint.
- Login rate limiting tested, including rejection of the 11th request.
- Full test suite: 46 passed, 0 failed.
- Frontend production build completed successfully.
- GitHub Actions workflow created to run tests and build the frontend on pushes and pull requests.

## Learning reflection

I learned how digital ticket signatures can help prevent forged tickets, how database constraints can prevent duplicate check-ins, how staff permissions protect event entry operations, and how HTTP security headers and rate limiting improve API security.

I also learned how GitHub Actions can automate testing and frontend builds whenever code is pushed or a pull request is created.

I reviewed the implementation and tested the features before proceeding with the submission preparation.