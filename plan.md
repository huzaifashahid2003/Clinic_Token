# plan.md: HOW we will build it

## 1. Files (What does each file do?)

- `index.html` — Main clinic application page. It will contain the booking form, cancellation functionality, Call Next button, patient search control, token list and status messages.
- `ui.js` — Handles localStorage loading and saving and connects the page controls to `createClinic()`. It filters the displayed token table using the search results and restores the full list when search is cleared.
- `logic.js` — Contains the core clinic logic through `createClinic()`. It will implement booking, cancellation, calling the next patient, token retrieval, patient search and business rules.
- `tests.html` — Runs the automated tests in the browser.
- `tests.js` — Contains the 8 test cases provided by the client. Do not modify the original 8 tests. Additional tests can be added at the bottom if needed.
- `test-tool.js` — Provides helper functions for running and displaying test results. Do not modify this file.

No new files will be added unless required and approved.

## 2. Data (What do we save, and what does it look like?)

Use browser `localStorage` to preserve application data after page refresh.

The application data will contain:

- `tokens` — An array containing all patient token records.
- `nextTokenNumber` — The next token number to assign.

Each token record will contain:

- `token` — Unique token number.
- `name` — Patient name.
- `phone` — Patient phone number.
- `status` — `waiting`, `called` or `cancelled`.

Example:

```javascript
{
  tokens: [
    { token: 1, name: "Ali", phone: "03001234567", status: "waiting" },
    { token: 2, name: "Ahmed", phone: "03007654321", status: "called" },
    { token: 3, name: "Usman", phone: "03001112222", status: "cancelled" }
  ],
  nextTokenNumber: 4
}
```

Data rules:

- Cancelled tokens remain saved and visible.
- Cancelled token numbers are never reused.
- Daily patient count includes `waiting` and `called` tokens.
- Daily patient count excludes `cancelled` tokens.
- The application uses a default daily limit of 20.
- The test system can provide a custom limit, such as 3.
- Each `createClinic()` instance must maintain its own independent state for automated tests.
- The browser application will load saved data when it opens and save changes to localStorage.

## 3. Functions (Which function follows which rule?)

The core logic will be implemented in `logic.js` using `createClinic()`.

The public interface must match the existing client tests:

```javascript
const clinic = createClinic({ limit: 3 });

clinic.book({ name: "Ali", phone: "03001234567" });
clinic.cancel(2);
clinic.callNext();
clinic.getTokens();
```

Functions:

1. `createClinic(options)` — Creates an independent clinic instance and accepts a configurable daily limit. Default limit is 20.
2. `book({ name, phone })` — Validates patient details, prevents duplicate waiting tokens, checks the daily limit and assigns the next sequential token number. (R1, R2, R3)
3. `cancel(token)` — Cancels an existing waiting token only. (R4)
4. `callNext()` — Selects the lowest waiting token and marks it as called. (R5)
5. `getTokens()` — Returns all token records with their current statuses. (R1–R5)
6. `searchTokens(query)` — Returns token records whose name or phone contains the trimmed query, using case-insensitive partial matching. It searches tokens in every status and does not change clinic data. An empty query returns all tokens.

Every action must return a consistent result:

- Successful action: `{ ok: true, token: number }` where applicable.
- Rejected action: `{ ok: false, error: "Clear error message" }`.

Rejected actions must not change existing data. (R6)

The browser application will handle localStorage loading and saving around the core clinic logic. The automated tests will use independent `createClinic()` instances without depending on browser storage. (R7)

## 4. How we will test

Use the existing `tests.html` page to run the client's automated tests.

The following 10 tests must pass:

- T1: First patient receives token 1.
- T2: Second patient receives token 2.
- T3: Same phone number cannot have two waiting tokens.
- T4: Fourth booking is refused when the daily limit is 3.
- T5: A waiting token can be cancelled.
- T6: After cancelling token 2, the next booking receives token 4, not token 2.
- T7: Call Next selects the lowest waiting token.
- T8: Calling next when nobody is waiting returns a clear error message.
- T9: A partial patient-name search returns only matching records.
- T10: A partial phone-number search returns only matching records.

Additional manual checks:

- Refresh the application and verify that saved data remains.
- Verify that cancelled tokens remain visible.
- Verify that called patients count toward the daily limit.
- Verify that cancelled patients do not count toward the daily limit.
- Verify that rejected actions do not modify token data.
- Verify that all token statuses display correctly.

All 8 original client tests and the 2 search tests must pass before the project is considered complete.