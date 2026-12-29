# Contributing

Thank you for taking an interest in this QA automation project. Contributions should improve test reliability, readability, maintainability or the quality of the evidence produced.

## Before Making a Change

1. Review the README and `docs/TEST_STRATEGY.md`.
2. Keep changes focused and explain the testing value they add.
3. Do not commit credentials, tokens, personal information, production data or employer-confidential material.
4. Use synthetic test data and public practice environments only.

## Local Validation

```bash
npm install
npx playwright install chromium
npm test
npm run api
```

For documentation-only changes, check links, command names and Markdown formatting before opening a pull request.

## Pull Request Expectations

- Explain the problem and the proposed change.
- Identify affected UI scenarios, API requests or documentation.
- Include test results or explain why tests could not be run.
- Attach redacted evidence when it materially helps reviewers.
- Update documentation when behaviour, setup or execution commands change.

## Quality Principles

- Prefer deterministic assertions and maintainable selectors.
- Avoid arbitrary timeouts when a reliable condition can be awaited.
- Keep page-specific behaviour in the relevant page object.
- Keep API assertions explicit and tied to the response contract being tested.
- Do not describe mock API behaviour as production persistence.