# Test Strategy

## 1. Purpose

This document describes the testing approach for the Demo Web Shop UI and JSONPlaceholder API automation project. It is intended to make the scope, execution approach, evidence and known limitations clear to reviewers.

## 2. In-Scope Coverage

### Web UI — Playwright

| Scenario | Primary objective | Test approach |
|---|---|---|
| Q1 — Invalid login | Validate rejection of invalid login details | Negative functional validation |
| Q2 — Registration and cart | Exercise registration and add-to-cart workflow | End-to-end functional validation |
| Q3 — Search and checkout | Exercise product search and checkout workflow | End-to-end workflow validation |

### API — Postman / Newman

- Retrieve user records from the JSONPlaceholder practice API.
- Capture a returned user identifier for use in a subsequent request.
- Submit a PUT request and validate the response representation.

JSONPlaceholder is a mock service. A successful PUT response is not evidence of persistent database modification.

## 3. Test Design Principles

- Derive assertions from observable application behaviour and the scenario objective.
- Prefer stable, user-visible assertions over implementation-specific assumptions.
- Keep test data generic and non-sensitive.
- Isolate scenarios where practical so failures are easier to diagnose.
- Use explicit waits and Playwright's auto-waiting rather than arbitrary fixed delays.
- Keep reusable page interactions in Page Object Model classes.

## 4. Execution

Install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

Run the UI suite:

```bash
npm test
```

Run an individual UI scenario:

```bash
npm run q1
npm run q2
npm run q3
```

Run the API collection:

```bash
npm run api
```

## 5. CI Validation

GitHub Actions runs the Playwright Chromium suite and Newman API collection on pushes and pull requests targeting `main`. The workflow also generates an npm dependency audit artifact. A successful functional test job does not imply that dependency vulnerabilities are absent; review the audit output separately.

## 6. Evidence and Reporting

- Use the GitHub Actions run as the source of truth for the execution result of a specific commit.
- Use uploaded Playwright reports and test artifacts to investigate failures.
- Use the `npm-security-audit` artifact to review dependency findings.
- Do not present historical screenshots or reports as evidence of a new execution.

## 7. Out of Scope and Limitations

- Production payment processing and real financial transactions.
- Persistent data changes on JSONPlaceholder.
- Cross-browser coverage beyond the configured Chromium project unless a workflow change explicitly adds it.
- Security certification or penetration-testing claims.
- Availability guarantees for third-party practice websites.

## 8. Exit Criteria

A run is considered functionally successful when the required Playwright and Newman jobs complete successfully and their assertions pass. Dependency audit findings, external-site instability and known limitations must still be reported independently.