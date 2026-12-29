# Security Policy

## Scope

This repository is a public learning and portfolio project. It uses a third-party practice website and the JSONPlaceholder mock API. It is not intended for production payment processing or handling sensitive data.

## Reporting a Concern

Please do not publish credentials, access tokens, personal information, customer records or exploitable details in a public issue. For a security concern, contact the repository maintainer privately through the contact options on the GitHub profile.

## Safe Use

- Never commit secrets, production credentials, payment card data or private customer information.
- Use only synthetic test data.
- Do not use real payment credentials on practice checkout pages.
- Review dependency audit findings and update dependencies only after compatibility validation.
- Treat a passing CI test run as functional evidence, not as proof that the dependency tree is free of known vulnerabilities.

## Dependency Findings

The CI workflow runs `npm audit` and uploads the output as an artifact. Findings are reviewed separately from functional test results. Avoid applying breaking major-version changes solely to silence an audit report without validating runtime compatibility.