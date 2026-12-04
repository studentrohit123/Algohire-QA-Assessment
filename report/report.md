# QA Engineer Take-Home Assessment — Submission Report
**Candidate:** [Your name]  
**Product:** Shady Meadows B&B / Restful Booker  
**Prepared:** 5 December 2026  
**Status:** Evidence-led draft. Unexecuted checks are explicitly marked; no results or defects are fabricated.

## Scope and environment
- Website: https://automationintesting.online/ (public practice site)
- API: https://restful-booker.herokuapp.com/ (API execution not captured in supplied evidence)
- Database: synthetic PostgreSQL dataset included verbatim from the assessment brief; reference time 2026-03-01 00:00.
- Supplied recordings: public website walkthrough (~120 s) and admin-navigation/login-page recording (~20 s).
- Browser/OS/device details were not provided in the recordings. Record them before submission; do not infer them.

## Part 1 — Product understanding
### Users and goals
1. **Guest / prospective guest:** browse room types and facilities, check dates and price, book a suitable room, and contact the property.
2. **Property owner / administrator:** authenticate to the admin area, manage rooms and bookings, and read/respond to guest messages.
3. **Returning guest / booking customer:** review room details, understand policies, manage booking-related communication, and avoid duplicate or incorrect reservations.

### Core flows
- Guest: landing page → rooms → room details → choose check-in/check-out → booking details → confirmation.
- Guest contact: contact section → enter contact details/message → submit → confirmation/owner receives message.
- Owner: admin entry → login → dashboard → manage room inventory / bookings / messages → changes reflected on public site.

### Top business and guest risks (ranked)
1. **Incorrect/overlapping booking or unavailable room sold:** direct revenue, guest relocation and trust impact.
2. **Wrong dates, guest details or price stored:** booking disputes and operational rework.
3. **Admin/public state disagreement:** owner believes inventory changed while guests see stale availability.
4. **Payment/deposit state mismatch:** financial loss, duplicate charge or false confirmation.
5. **Contact/message loss or exposure:** missed guest requests and privacy/reputation impact.

### Assumptions and product-owner questions
- Does checkout date free inventory at the start of that day? What is the canonical timezone?
- Are room numbers unique? Can one room have multiple active bookings if date ranges do not overlap?
- Which booking statuses consume inventory (pending, confirmed, cancelled)?
- Is payment handled by this product or an external provider? What is the idempotency rule?
- Can guests amend/cancel bookings? What are the cutoff and refund rules?
- Which admin roles and permissions exist? Should all admin actions be audited?
- What validation, retention and privacy rules apply to contact messages and guest data?

## Part 2 — Exploratory testing
**Important evidence boundary:** the supplied public recording is a guided screen walkthrough, not a 45–60 minute exploratory-session log. The admin recording reaches the login form but does not provide reliable proof of a successful or failed credential attempt. Therefore the three required time-boxed sessions are documented as charters/plans, not falsely represented as completed.

### Session charter A — Public discovery and booking (45–60 min; planned)
- Mission: assess discoverability, room information, date selection and booking completion.
- Heuristics: user-journey tour, boundary testing, SFDIPOT (Structure, Function, Data, Interfaces, Platform, Operations, Time).
- Planned probes: room cards; empty/valid/reversed date ranges; same-day checkout; past dates; unavailable dates; guest-field validation; double submit; refresh/back navigation.
- Video observations: landing page, room listing (Single/Double/Suite visible), availability control, room detail, calendar/price panel and booking action are present.
- Not established: successful booking, server-side persistence, email/confirmation, boundary behaviour.
- Skipped/unverified: payment, cancellation, mobile viewport, accessibility keyboard/screen-reader.

### Session charter B — Admin state and permissions (45–60 min; blocked/planned)
- Mission: verify authentication and room/booking/message administration, then compare public state.
- Heuristics: state-transition tour, roles/permissions, error guessing.
- Evidence: supplied short recording navigates to the admin login page and shows username/password fields. It does not prove an authenticated session or a valid/invalid credential response.
- Outcome: admin workflow remains **blocked/unverified**; no admin CRUD or permissions claim is made.
- Next probes: approved test credentials from product owner; wrong/missing credentials; direct route access; session expiry; create/edit/delete room; booking status change; message read state; public-site reflection.

### Session charter C — UI/API consistency (45–60 min; planned)
- Mission: inspect browser network calls and compare UI values with API response.
- Heuristics: consistency oracle, data-flow tour, boundary/state-based thinking.
- Planned probes: capture room list, availability, booking create and contact submit; replay read-only calls; compare status, payload, dates and price; inspect error responses.
- Outcome: network panel/request-response evidence was not included in the supplied recording; no UI/API mismatch is claimed.

## Part 3 — Test case design
The companion workbook contains 35 website test cases with all required fields, priority, type, layer and 8 automation-first candidates. Cases are design artefacts and must be executed against the live environment before being labelled Pass/Fail. Coverage includes UI, UX, functional, negative/edge, integration and non-functional layers.

## Part 4 — API testing
The Postman collection contains 18 requests grouped into health/read, authentication, a sequential booking lifecycle and negative/edge cases. The lifecycle uses token and booking-ID variables and includes response assertions. The environment template contains no credentials or token.

**Execution status:** collection execution evidence was not supplied. Accordingly, authentication behaviour, wrong-endpoint behaviour, response-time results and three API/documentation differences remain **not verified**. Do not report expected Postman assertions as observed results. Capture request/response pairs and redact tokens before submission.

## Part 5 — SQL data verification
`sql/queries.sql` includes the provided synthetic schema and rows, four required queries, and data-audit queries. It is PostgreSQL syntax. The required date logic treats occupied intervals as `[checkin, checkout)`, so checkout frees the room on that date.

### Data issues identifiable from the supplied rows (static inspection; run queries to capture outputs)
- Duplicate room number `101` (room IDs 1 and 6).
- Missing/non-positive room rates: room 5 has NULL; room 7 has 0.
- Invalid booking date ranges: booking 3 checks out before check-in; booking 4 has same-day checkout.
- Orphan room reference: booking 6 references room 9.
- Orphan guest reference: booking 7 references guest 42.
- Malformed email: guest 5 address lacks `@`.
- Potential duplicate guest identity: guest IDs 1 and 4 share case-insensitive email/name/phone identity (email case differs).
- Orphan payment: payment 7 references booking 15.
- Duplicate captured payment rows: booking 2 has two identical captured charges.
- Payment/booking amount mismatch: booking 8 total is 21,000 while captured payment is 25,000; booking 2 has captured total 15,000 vs booking total 7,500.
- Orphan message: message 3 references guest 99.
- Inconsistent status casing: `confirmed` and `Confirmed` both occur.

These are **data-quality findings in the supplied synthetic dataset**, not defects proven to exist in the live website or API. Run the audit SQL and attach query outputs. For API comparisons, use only safe made-up payloads and record actual responses.

Most serious candidate: duplicate captured charge rows for booking 2. Potential impact is double charging; verify whether duplicate rows are truly duplicate transactions using payment-provider reference/idempotency metadata before calling it a confirmed production defect. Suggested prevention: unique idempotency/payment reference and transactional duplicate-charge protection.

## Part 6 — Bug reports and issue register
The brief requires at least 8 real issues, including at least 2 API issues and 1 data issue. Only the synthetic dataset is currently sufficient to identify data-quality candidates. The supplied recordings do not establish eight reproducible live defects, and no API response evidence was supplied. Therefore this package does **not** invent eight bug reports.

Use `evidence/bug-register.csv` to record verified issues. Initial data candidates are listed as **DATA-CANDIDATE** with evidence still required. The admin login page being visible is an observation, not a confirmed bug. A login failure can only be reported after using approved valid credentials and capturing the exact response.

## Part 7 — Test strategy and improvements
### Test pyramid
- **Unit (largest share, ~60%):** date-range overlap, pricing, validation, status transitions, authorization policy and payment idempotency. Fast feedback and deterministic edge coverage.
- **API/integration (~30%):** booking lifecycle, authentication/authorization, persistence, payment state, and contract checks. Assert status/body/headers and data invariants.
- **UI end-to-end (~10%):** a small critical-path smoke set for room discovery, booking, contact and admin state reflection. Use stable role/label locators and avoid brittle CSS.
- **Manual exploratory:** targeted charters for usability, responsive behaviour, permissions, unusual state transitions and cross-layer discrepancies.

### Smoke suite
1. Home page and room list load.
2. Room details render name, facilities and price.
3. Valid date range can be selected and availability is shown.
4. Booking form validates required fields and confirms successful submission.
5. Contact form validates and acknowledges submission.
6. API health, create/read/update/delete booking lifecycle succeeds with isolated test data.

### Regression suite
- Date boundaries, overlap/checkout semantics, unavailable room handling.
- Guest field validation, special/long text, repeated submit and refresh/back behaviour.
- Booking status transitions and public/admin consistency.
- Auth missing/invalid/expired token and permission matrix.
- Payment amount, duplicate/idempotency and cancellation/refund states.
- Responsive layout, keyboard navigation, labels, focus and contrast.

### Release checklist
- Critical smoke tests pass; no open P0/P1 defects.
- API contract and authorization checks pass.
- Booking/date/pricing/payment invariants verified in database.
- Migration/constraints reviewed; rollback plan available.
- Accessibility and supported-browser checks completed.
- Logs/monitoring and audit trail reviewed; secrets/PII absent from build artefacts.

### Shared/resetting test data and flakiness
Create test data at test start; store returned IDs in variables; clean up only records created by the test. Never depend on pre-existing IDs or order. Use unique synthetic email/name suffixes, bounded retries only for transient infrastructure errors, explicit waits on observable state, and attach request/response plus trace on failure. Avoid parallel destructive tests against shared environments; record reset windows and environment timestamp.

### First three quality measures
1. **Critical user-journey pass rate:** measures whether guests can discover and book rooms.
2. **Escaped defect rate by severity:** shows whether high-impact issues reach users.
3. **API contract / data-invariant failure rate:** catches divergence among UI, API and persisted booking/payment data.

### Five prioritised improvements
| Priority | Problem | Change | Effort / value |
|---|---|---|---|
| P1 | Overlapping or invalid booking dates can corrupt inventory | Centralise date-range validation and enforce non-overlap for active bookings | Medium / Very high |
| P1 | Duplicate payment risk | Idempotency key plus unique payment-provider reference and reconciliation job | Medium / Very high |
| P1 | Admin/public state may diverge | Publish state changes transactionally and invalidate/cache-refresh public availability | Medium / High |
| P2 | Weakly constrained synthetic data patterns | Add FK, CHECK, UNIQUE and controlled status constraints after confirming business rules | Medium / High |
| P2 | Shared environment creates flaky tests | Provide isolated seeded test tenants/data reset API and CI smoke environment | High / High |

## Part 8 — Walkthrough video / submission
The supplied videos are product walkthrough evidence, not the required <=3-minute assessment walkthrough. The requested final walkthrough must show a live chained API run with assertions and reproduce the most important verified bug. This remains outstanding because API execution and a reproducible live bug were not evidenced.

## Submission integrity statement
AI assistance was used to structure this report, test-design workbook, SQL queries and starter automation. The candidate must independently execute the tests, verify each claim, add the real environment details and be prepared to explain every artefact. No unobserved execution result is represented as fact.
