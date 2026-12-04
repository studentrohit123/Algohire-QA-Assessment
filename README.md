# Algohire QA Engineer Take-Home Assessment

**Candidate:** [Add your name]  
**Assessment:** QA Engineer (Fresher, 0–1 year)  
**Prepared:** 5 Dec 2026

## Index
- `report/report.pdf` — product brief, exploratory status, API plan/status, SQL findings, issue register and test strategy. Editable source: `report/report.md`.
- `test-cases/test-cases.xlsx` — 35 website test cases and 8 automation-first candidates.
- `api/collection.json` — 18 Postman requests; `api/environment.example.json` has blank-safe variables.
- `sql/queries.sql` — PostgreSQL schema/data, four required queries and data audits.
- `exploratory/` — three session charters/status records.
- `evidence/` — issue register and evidence index.
- `automation/` — Playwright starter tests and README.
- `video/` — requirements for the <=3 minute final walkthrough.

## Scope and environment
Website: https://automationintesting.online/  
API: https://restful-booker.herokuapp.com/  
Database: synthetic PostgreSQL dataset from the assessment PDF.  
Browser/OS/device: **not present in supplied recordings; candidate must record actual environment before submission.**

## Evidence status — read before submission
The supplied ~120 s video shows the public home page, room list, availability area, room detail/calendar/price summary and contact section. The ~20 s admin recording shows navigation to the admin login form only; it does not establish a successful login or a confirmed invalid-credentials bug. No browser Network evidence, API run output, SQL execution output, or completed 45–60 minute exploratory logs were supplied. The report therefore distinguishes observations, data candidates and unverified checks.

**This repository is a prepared assessment package, not a claim that all live execution requirements have passed.** The brief requires three completed exploratory sessions, API evidence including three documentation differences, eight real issues (including two API issues), SQL query outputs, and a <=3-minute live walkthrough. These cannot honestly be fabricated from the supplied recordings.

## AI-use note
AI assisted with structuring the report, test design, SQL and starter automation. The candidate must execute and verify every result, replace placeholders, and be able to explain all artefacts.

## Before making repository public
- Add candidate name and actual browser/OS/device/date-time.
- Run SQL in PostgreSQL and attach outputs.
- Run the Postman collection and capture sanitized evidence.
- Complete the three exploratory sessions and bug reports using reproducible evidence.
- Run Playwright tests and fix selectors if needed.
- Record the required <=3 minute walkthrough and add a viewable link.
- Ensure no passwords, tokens, personal autofill data or real PII are committed.
