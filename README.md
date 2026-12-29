# Demo Web Shop UI & JSONPlaceholder API Automation

A JavaScript-based QA practice project combining Playwright UI automation for Demo Web Shop with Postman/Newman API testing for JSONPlaceholder.

## Scope

### UI automation
- Q1 — Invalid login validation.
- Q2 — Registration and add-to-cart workflow.
- Q3 — Product search and checkout workflow.

The project uses Playwright Test and the Page Object Model (POM), with test data stored separately.

### API automation
- GET user records from JSONPlaceholder.
- Save a returned user ID as a collection variable.
- PUT an updated user representation and validate the response.

**Important:** JSONPlaceholder is a mock API. PUT responses simulate an update and do not persist changes to a production database.

## Technology Stack

- JavaScript / Node.js
- Playwright Test
- Page Object Model
- Postman / Newman
- Allure reporting
- Git / GitHub

## Project Structure

- pages/ — page-object classes.
- tests/ — Playwright test specifications.
- test-data/ — reusable test data.
- api-tests/ — Postman collection.
- playwright.config.js — browser and reporter configuration.

Generated output such as node_modules/, playwright-report/, allure-results/, and allure-report/ should remain excluded from version control.

## Setup

Requirements: Node.js LTS and npm.

```bash
git clone https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation.git
cd DemoWebShop-Playwright-API-Automation
npm install
npx playwright install chromium
```

## Run UI Tests

```bash
npx playwright test tests/q1-invalid-login.spec.js
npx playwright test tests/q2-register-cart.spec.js
npx playwright test tests/q3-search-checkout.spec.js
npx playwright test
```

## Run API Tests

```bash
npx newman run "api-tests/Module 09 - JSONPlaceholder Users API.postman_collection.json"
```

Confirm the actual collection filename in api-tests/ before running; use the exact committed filename if it differs.

## Reports

```bash
npx playwright show-report
allure generate allure-results --clean -o allure-report
allure open allure-report
```

## Execution Status

The submitted project materials include a historical report of successful UI and API execution. The current repository state has not been freshly executed as part of this documentation refresh. Therefore, no current pass rate is asserted here. Run the commands above and review the generated reports before using a result as current evidence.

The live practice website may change its DOM, validation messages, or checkout steps. Verify selectors and required fields against the live site before changing test logic. Use practice data only; never enter real payment credentials.

## Repository

[DemoWebShop-Playwright-API-Automation](https://github.com/jobaelhaquearif/DemoWebShop-Playwright-API-Automation)
