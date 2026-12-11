// The 8 given tests. Do not change them. Add your own at the bottom.
function p(n) { return { name: "Patient " + n, phone: "0300-" + n }; }
function clinic(n) { const c = createClinic({ limit: 3 }); for (let i = 1; i <= n; i++) accepted(c.book(p(i)), "Booking " + i); return c; }
function statusOf(c, token) { const t = c.getTokens().find(x => x.token === token); return t ? t.status : "missing"; }

test("T1 (R1) The first patient gets token 1", () => {
  const r = clinic(0).book(p(1)); accepted(r); equal(r.token, 1, "Token");
});
test("T2 (R1) The second patient gets token 2", () => {
  const r = clinic(1).book(p(2)); accepted(r); equal(r.token, 2, "Token");
});
test("T3 (R2) The same phone cannot have two waiting tokens", () => {
  const c = clinic(1); refused(c.book(p(1))); equal(c.getTokens().length, 1, "Number of tokens");
});
test("T4 (R3) With a limit of 3, the fourth booking is refused", () => {
  const c = clinic(3); refused(c.book(p(4))); equal(c.getTokens().length, 3, "Number of tokens");
});
test("T5 (R4) Token 2 can be cancelled", () => {
  const c = clinic(3); accepted(c.cancel(2)); equal(statusOf(c, 2), "cancelled", "Status");
});
test("T6 (R3, R4) After token 2 is cancelled, the next booking gets token 4, not 2", () => {
  const c = clinic(3); refused(c.book(p(4)), "Booking when full"); c.cancel(2); const r = c.book(p(4)); accepted(r); equal(r.token, 4, "Token");
});
test("T7 (R5) Call next picks the lowest waiting token", () => {
  const c = clinic(3); c.cancel(1); const r = c.callNext(); accepted(r); equal(r.token, 2, "Token"); equal(statusOf(c, 2), "called", "Status");
});
test("T8 (R6) Nobody waiting gives a clear message", () => {
  refused(clinic(0).callNext());
});

// MY TESTS (write these after the client change)
// test("T9 (R8) ...", () => { ... });

test("T9 (R8) Search by partial patient name returns only matching records", () => {
  const c = createClinic({ limit: 5 });
  accepted(c.book({ name: "Ali Raza", phone: "03001234567" }));
  accepted(c.book({ name: "Ahmed Khan", phone: "03005550000" }));
  accepted(c.book({ name: "Alina Noor", phone: "03112223333" }));
  accepted(c.callNext());
  accepted(c.cancel(3));

  const matches = c.searchTokens("ALI");
  equal(matches.length, 2, "Matching records");
  equal(matches[0].token, 1, "First matching token");
  equal(matches[0].status, "called", "Called token status");
  equal(matches[1].token, 3, "Second matching token");
  equal(matches[1].status, "cancelled", "Cancelled token status");
});

test("T10 (R8) Search by partial phone number returns only matching records", () => {
  const c = createClinic({ limit: 5 });
  accepted(c.book({ name: "Ali Raza", phone: "03001234567" }));
  accepted(c.book({ name: "Zara Noor", phone: "03104561234" }));
  accepted(c.book({ name: "Ahmed Khan", phone: "03005550000" }));
  accepted(c.callNext());

  const matches = c.searchTokens("456");
  equal(matches.length, 2, "Matching records");
  equal(matches[0].phone, "03001234567", "First matching phone");
  equal(matches[0].status, "called", "Called token status");
  equal(matches[1].phone, "03104561234", "Second matching phone");
  equal(matches[1].status, "waiting", "Waiting token status");
});
