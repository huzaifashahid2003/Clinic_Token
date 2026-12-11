# Clinic Token Management System — Specification

## 1. Problem Statement

A small clinic faces crowding at the reception desk because patients wait for their turns and sometimes argue about who should be served next.

The goal is to build a simple digital token management page where patients can book a token using their name and phone number, cancel their token, and allow the receptionist to call the next patient.

The system must display all tokens with their current status: waiting, called, or cancelled.

## 2. Functional Requirements

### FR-1: Book a Token
The system must allow a patient to book a token by providing:
- Patient name
- Phone number

### FR-2: Cancel a Token
The system must allow a patient to cancel an existing waiting token.

### FR-3: Call Next Patient
The system must allow the receptionist to call the next patient in the queue.

### FR-4: View All Tokens
The system must display all booked tokens along with their current status:
- Waiting
- Called
- Cancelled

### FR-5: Token Number Assignment
The system must automatically assign token numbers starting from 1 and increasing by 1 for every new booking.

## 3. Constraints and Business Rules

### R1: Booking Validation
- Patient name is required.
- Phone number is required.
- Token numbers must start at 1 and increase by 1 for every new booking.

### R2: Duplicate Waiting Tokens
- One phone number cannot have two waiting tokens at the same time.
- A patient can book again after their previous token has been called or cancelled.

### R3: Daily Patient Limit
- The maximum daily limit is 20 patients.
- Cancelled tokens do not count toward the daily limit.
- Called patients count toward the daily limit.

### R4: Token Cancellation
- Only a waiting token can be cancelled.
- A cancelled token number must never be reused.

### R5: Call Next Patient
- The system must select the waiting token with the lowest token number.
- The selected token must be marked as called.

### R6: Rejected Actions and Empty Queue
- If an action is rejected, no data must be changed.
- If nobody is waiting, the system must display a clear message.

### R7: Data Persistence
- All token data must remain available after refreshing the page.
- Token data must not disappear when the page is refreshed.

### R8: Patient Search
- The receptionist must be able to search patients by name or phone number.
- Search must return partial matches and compare without regard to letter case.
- Search must include tokens with waiting, called and cancelled statuses.
- Clearing the search must show all tokens again.

### R9: Single-Day Operation
- This version is designed for one day only.
- Automatic new-day reset is not included.

## 4. Edge Cases and Error Handling

The application must handle the following situations:

- Empty patient name.
- Empty phone number.
- Duplicate phone number with an existing waiting token.
- Booking when the daily patient limit has been reached.
- Cancelling a token that does not exist.
- Cancelling a token that has already been called.
- Calling the next patient when nobody is waiting.
- Searching by a partial patient name or phone number.
- Attempting to perform an invalid or rejected action.
- Refreshing the page after booking, cancelling, or calling a patient.

For every rejected action:
- Display a clear error message explaining why the action was rejected.
- Do not modify existing token data.

For an empty queue:
- Display a clear message that no patients are waiting.

## 5. Acceptance Criteria

The project will be considered complete when:

1. A patient can book a token using their name and phone number.
2. The first patient receives token number 1.
3. Each new booking receives the next sequential token number.
4. A phone number cannot have two waiting tokens at the same time.
5. A patient can book again after their previous token has been called or cancelled.
6. The daily patient limit of 20 is enforced correctly.
7. Cancelled tokens do not count toward the daily limit.
8. Called patients count toward the daily limit.
9. Only waiting tokens can be cancelled.
10. Cancelled token numbers are never reused.
11. Call Next selects the lowest waiting token.
12. Called tokens are marked with the called status.
13. All tokens are displayed with their correct status.
14. Rejected actions do not change any data.
15. Clear error messages are displayed for rejected actions.
16. A clear message is displayed when nobody is waiting.
17. Token data persists after refreshing the page.
18. The receptionist can search using a partial patient name or phone number.
19. Search results include matching waiting, called and cancelled tokens.

## 6. Out of Scope

The following features are not part of this project:

- User login and authentication.
- SMS notifications.
- Automatic new-day reset.

Do not add these features unless the user explicitly approves a change in scope.

This version is designed for one day only.

## 7. Final Deliverable

A working, simple clinic token management page that allows the receptionist to:

- Book patient tokens using name and phone number.
- Cancel waiting tokens.
- Call the next patient in the queue.
- View all tokens with their current status: waiting, called, or cancelled.
- Enforce the defined business rules.
- Search patients by partial name or phone number across all token statuses.
- Prevent duplicate waiting tokens for the same phone number.
- Enforce the daily patient limit.
- Retain token data after page refresh.

The implementation must satisfy all acceptance criteria defined in this document.