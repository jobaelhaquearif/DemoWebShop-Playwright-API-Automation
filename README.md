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

## Execution Status and Limitations
The screenshots and report files in this repository are historical evidence from earlier execution. They are not proof that the current repository state has passed a fresh run. No current pass rate is claimed in this README.

The practice website is an external dependency and may change its selectors, validation messages, product catalogue, or checkout flow. Re-run the suite and inspect failures against the live site before treating the results as current evidence. The checkout scenario interacts with a third-party practice website; do not use real payment credentials.

## Repository
[DemoWebShop-Playwright-API-Automation](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation)
