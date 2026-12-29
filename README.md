# Demo Web Shop UI & JSONPlaceholder API Automation

[![QA Automation](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation/actions/workflows/qa-automation.yml/badge.svg)](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation/actions/workflows/qa-automation.yml)

A JavaScript QA automation practice project combining Playwright UI tests for Demo Web Shop with Postman/Newman API tests for JSONPlaceholder.

## Project Scope

### Playwright UI automation
- **Q1:** Invalid login validation.
- **Q2:** User registration and add-to-cart workflow.
- **Q3:** Product search and end-to-end checkout workflow.

The UI suite uses Playwright Test and the Page Object Model (POM). Reusable input values are maintained in `test-data/test-data.json`.

### Postman / Newman API automation
- Retrieve user records from JSONPlaceholder.
- Store a returned user ID in a collection variable.
- Send a PUT request with an updated user representation and validate the response.

> **API limitation:** JSONPlaceholder is a mock API. Its PUT response simulates an update; it does not persist changes to a production database.

## Technology Stack
- JavaScript / Node.js
- Playwright Test
- Page Object Model
- Postman / Newman
- Allure reporting
- Git / GitHub

## Repository Structure
- `pages/` — Page Object Model classes.
- `tests/` — Playwright test specifications.
- `test-data/` — reusable, non-production test data.
- `api-tests/` — Postman collection.
- `playwright.config.js` — browser, base URL, timeout, and reporter configuration.

## Prerequisites
- Node.js LTS
- npm
- Chromium browser (installed in the setup step below)

## Setup

```bash
git clone https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation.git
cd DemoWebShop-Playwright-API-Automation
npm install
npx playwright install chromium
```

## Execute UI Tests

Run the full Chromium suite:

```bash
npm test
```

Run an individual scenario:

```bash
npm run q1
npm run q2
npm run q3
```

Run with the browser UI visible when debugging:

```bash
npx playwright test --project=chromium --headed
```

## Execute API Tests

```bash
npm run api
```

## Continuous Integration

GitHub Actions is configured to run the Chromium Playwright suite and Newman API collection on pushes and pull requests targeting `main`. Test artifacts are uploaded when available. The workflow result must be checked before treating a commit as validated.

## Reports

Open the Playwright HTML report after a test run:

```bash
npm run report:html
```

Generate and open the Allure report:

```bash
npm run report:allure
npm run report:allure:open
```

## Test Data and Security
- The committed test data uses generic dummy values.
- Do not add real personal information, production credentials, payment details, access tokens, or secrets to the repository.
- Use only practice data on the public Demo Web Shop site.

## Verified CI Execution

Latest verified GitHub Actions run: **QA Automation #10** (29 December 2026).

| Suite | Result |
|---|---:|
| Playwright UI scenarios | 3 passed, 0 failed |
| Newman API requests | 2 executed, 0 failed |
| Newman assertions | 9 passed, 0 failed |
| Combined automated checks | 12 passed, 0 failed |

The run completed both the Playwright UI and Newman API jobs successfully. The Playwright report and test artifacts were uploaded as a GitHub Actions artifact (14-day retention).

> **Security follow-up:** The same CI run reported 20 npm audit vulnerabilities (7 moderate, 12 high, 1 critical). The test run passed, but dependency security remediation remains in progress. A passing test suite does not mean the dependency tree is vulnerability-free.

## Execution Status and Limitations
Screenshots and report files committed in this repository may represent earlier executions. The verified CI metrics above refer specifically to the recorded GitHub Actions run and its tested commit.

The practice website is an external dependency and may change its selectors, validation messages, product catalogue, or checkout flow. Re-run the suite and inspect failures against the live site before treating the results as current evidence. The checkout scenario interacts with a third-party practice website; do not use real payment credentials.

## Repository
[DemoWebShop-Playwright-API-Automation](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation)
