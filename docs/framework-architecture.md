# Framework Architecture

## Stack
- TypeScript (strict mode)
- Playwright Test runner
- Page Object Model (POM)
- Playwright HTML reporter
- GitHub Actions CI with Chromium, Firefox and WebKit matrix

## Design
`tests/` contains business-readable test scenarios. `src/pages/` contains page objects and reusable UI actions. `src/fixtures/test.ts` provides the `app` and `loggedIn` fixtures. `playwright.config.ts` centralises browser projects, timeouts, traces, screenshots, video and reporting.

## Execution flow
1. Playwright creates an isolated browser context and page per test.
2. The `app` fixture creates the `SauceDemo` facade and page objects.
3. The `loggedIn` fixture authenticates using `standard_user`.
4. A spec calls page-object actions and asserts user-visible outcomes.
5. On failure, Playwright retains trace, screenshot and video diagnostics.
6. The HTML report is written to `playwright-report/`.

## Browser strategy
The local default run executes Chromium, Firefox and WebKit. Use `--project=chromium` to run one browser. CI uses a three-browser matrix so a browser-specific failure is isolated.

## Reliability principles
- Prefer locator-based auto-waiting and web-first assertions.
- Keep selectors and page actions inside page objects.
- Use isolated contexts per test.
- Keep credentials configurable through environment variables.
- Never commit `.env`, `node_modules`, generated reports or test artifacts.

## Scope
This is UI automation for the public SauceDemo demonstration storefront. It does not test internal APIs, real payments, production security controls or backend implementation details.
