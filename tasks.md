# tasks.md: Small Steps in Order

- [x] **Task 1 (R1, R7):** Inspect the existing project files and understand the starter code. Implement the basic `createClinic()` structure in `logic.js`.  
  **Check:** `logic.js` loads without errors and `createClinic({ limit: 3 })` returns a clinic object.

- [x] **Task 2 (R1, R2, R3):** Implement `book()` inside `createClinic()` with name and phone validation, duplicate waiting phone prevention, daily limit checking and sequential token assignment.
  **Check:** T1, T2, T3 and T4 pass.

- [x] **Task 3 (R4, R6):** Implement `cancel(tokenNumber)` to cancel only existing waiting tokens. Cancelled token numbers must never be reused.
  **Check:** T5 and T6 pass. Rejected cancellations do not change token data.

- [x] **Task 4 (R5, R6):** Implement `callNext()` to select the lowest waiting token and mark it as called.
  **Check:** T7 and T8 pass.

- [x] **Task 5 (R3, R4):** Implement `getTokens()` and daily patient counting. Ensure waiting and called tokens count toward the limit, while cancelled tokens do not.
  **Check:** Token statuses are correct and the daily limit is enforced correctly.

- [x] **Task 6 (R7):** Implement localStorage persistence in `ui.js`. Preserve token records, statuses and the next token number after refreshing the page.
  **Check:** Refresh the page and verify that previously saved data remains available.

- [x] **Task 7 (R1–R7):** Build the clinic interface in `index.html` and connect it with `ui.js` and `logic.js`. Add booking, cancellation, Call Next and token-list functionality with clear success and error messages.
  **Check:** All application features work through the browser interface.

- [x] **Task 8 (R1–R7):** Run all 8 existing automated tests using `tests.html` and perform additional manual testing. Fix any failing tests.
  **Check:** All 8 client tests pass and all manual checks work correctly.

- [x] **Task 9 (R8):** Implement `searchTokens(query)` and connect patient search to the existing token table. Search partial name or phone matches case-insensitively across waiting, called and cancelled tokens; clear search to restore the full list.
  **Check:** Search filters to matching records, includes each status, and does not alter token data.

- [x] **Task 10 (R8):** Add T9 and T10 after the original tests in `tests.js`, then run all 10 tests and verify the search interface.
  **Check:** T9 and T10 pass, all original tests remain unchanged and passing, and clearing search restores all tokens.