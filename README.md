# Demo Web Shop UI & JSONPlaceholder API Automation

[![QA Automation](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation/actions/workflows/qa-automation.yml/badge.svg)](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation/actions/workflows/qa-automation.yml)

A JavaScript QA automation project combining Playwright UI tests for Demo Web Shop with Postman/Newman API tests for JSONPlaceholder.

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
- Git / GitHub Actions

## Repository Structure
- `pages/` — Page Object Model classes.
- `tests/` — Playwright test specifications.
- `test-data/` — reusable, non-production test data.
- `api-tests/` — Postman collection.
- `playwright.config.js` — browser, base URL, timeout, and reporter configuration.
- `.github/workflows/` — CI automation and dependency/security checks.

## Prerequisites
- Node.js 24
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

GitHub Actions runs the Chromium Playwright suite and Newman API collection on pushes and pull requests targeting `main`. The workflow also runs an npm dependency audit and uploads the audit output as an artifact. Playwright reports and test artifacts are uploaded when available.

[View GitHub Actions runs](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation/actions).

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

## Verified CI Execution

Latest verified workflow run: [QA Automation #22](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation/actions/runs/52465568673).

| Check | Result |
|---|---:|
| Playwright UI scenarios | 3 passed |
| Newman API requests | 2 executed |
| Newman assertions | 9 passed |
| Combined automated checks | 12 passed |
| npm audit | Executed; findings retained as an artifact |

Both the Playwright UI and Newman API jobs completed successfully in this run. The npm security audit artifact was uploaded separately for review.

> **Security status:** The audit reported 20 dependency vulnerabilities (1 critical, 12 high, 7 moderate). The audit is currently non-blocking, so a green CI result confirms the test jobs passed; it does **not** mean the dependency tree is vulnerability-free. Dependency remediation requires compatibility review before applying major-version changes.

## Test Data and Security

- The committed test data uses generic dummy values.
- Do not add real personal information, production credentials, payment details, access tokens, or secrets to the repository.
- Use only practice data on the public Demo Web Shop site.
- Never use real payment credentials on a practice checkout flow.

## Execution Status and Limitations

Screenshots and report files committed in this repository may represent earlier executions. The CI metrics above refer specifically to the linked workflow run and its tested commit.

The practice website is an external dependency and may change its selectors, validation messages, product catalogue, or checkout flow. Re-run the suite and inspect failures against the live site before treating the results as current evidence. The checkout scenario interacts with a third-party practice website.

## Repository

[DemoWebShop-Playwright-API-Automation](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation)
