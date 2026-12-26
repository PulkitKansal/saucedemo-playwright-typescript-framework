# Framework Architecture — SauceDemo TypeScript + Playwright

## 1. Overview

This project implements a maintainable UI test automation framework using TypeScript and Playwright Test.

The framework follows the Page Object Model (POM), uses reusable Playwright fixtures, and supports cross-browser execution across Chromium, Firefox and WebKit.

It also integrates GitHub Actions for continuous integration, browser-specific test reporting, automated artifact management and GitHub Pages deployment.

### Architecture objectives

- Maintain separation between test scenarios and UI implementation.
- Promote reusable page interactions and test setup.
- Support independent and parallel browser execution.
- Improve test reliability through Playwright's auto-waiting and web-first assertions.
- Capture execution diagnostics for failed tests.
- Generate structured JSON and HTML reports.
- Publish browser-specific reports and a dynamic execution dashboard.

---

## 2. Technology Stack

| Component | Technology | Responsibility |
|---|---|---|
| Programming language | TypeScript | Test implementation |
| Test runner | Playwright Test | Test execution and lifecycle |
| Architecture | Page Object Model | UI abstraction |
| Test setup | Playwright Fixtures | Reusable test dependencies |
| Browser automation | Playwright | Browser interaction |
| Reporting | HTML and JSON reporters | Execution results |
| Runtime | Node.js | JavaScript execution |
| Package management | npm | Dependency management |
| CI/CD | GitHub Actions | Automated execution |
| Hosting | GitHub Pages | Public reporting dashboard |

---

## 3. High-Level Architecture

The framework is divided into five main layers.

### Layer 1 — Test specifications

Location: `tests/`

Contains business-readable test scenarios grouped by functionality.

Files:

- `authentication.spec.ts`
- `inventory-products.spec.ts`
- `cart.spec.ts`
- `checkout.spec.ts`
- `navigation-session.spec.ts`

Responsibilities:

- Define test scenarios.
- Arrange required test data.
- Call reusable page-object methods.
- Verify expected user-visible behaviour.
- Keep test logic separate from low-level UI interactions.

### Layer 2 — Test fixtures

Location: `src/fixtures/test.ts`

Fixtures provide reusable test dependencies.

The framework exposes:

- `app` — Provides the application facade and page objects.
- `loggedIn` — Provides an authenticated application state for tests that require a logged-in user.

Benefits:

- Reduces repeated setup code.
- Centralises test initialisation.
- Improves test readability.
- Uses Playwright's fixture lifecycle for dependency management.

### Layer 3 — Application and page objects

Location: `src/pages/`

The Page Object Model encapsulates page-specific locators and interactions.

| File | Responsibility |
|---|---|
| `app.ts` | Application facade and page-object coordination |
| `base.page.ts` | Shared base-page functionality |
| `login.page.ts` | Login page interactions and validation |
| `inventory.page.ts` | Product listing, sorting and product actions |
| `cart.page.ts` | Shopping cart interactions |
| `checkout.page.ts` | Checkout workflow interactions |

**Why use POM?**

Without POM, selectors and UI interactions can become duplicated across test files.

With POM:

- Locators are maintained in reusable page classes.
- UI changes can be handled centrally.
- Test specifications remain focused on business behaviour.
- Maintenance becomes easier as test coverage grows.

### Layer 4 — Browser and test configuration

Location: `playwright.config.ts`

This file centralises the Playwright execution settings.

Key configuration areas:

| Setting | Purpose |
|---|---|
| `testDir` | Defines the test directory |
| `fullyParallel` | Enables parallel test execution |
| `forbidOnly` | Prevents focused tests in CI |
| `retries` | Configures CI retries |
| `workers` | Controls CI worker count |
| `timeout` | Defines test timeout |
| `expect.timeout` | Defines assertion timeout |
| `reporter` | Configures list and HTML reporting |
| `outputDir` | Stores test execution outputs |
| `baseURL` | Configures the application URL |

### Browser projects

The framework defines three independent browser projects:

```typescript
const browsers = [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  { name: "webkit", use: { ...devices["Desktop Safari"] } }
];
```

This allows the same test specifications to execute across different browser engines.

---

## 4. Test Execution Lifecycle

The execution lifecycle follows this sequence:

1. Playwright discovers the test specifications.
2. A browser project is selected.
3. Playwright creates an isolated browser context and page for each test.
4. The required fixtures are initialised.
5. The application facade provides the required page objects.
6. Tests perform UI actions through page-object methods.
7. Assertions validate expected outcomes.
8. Playwright generates execution results.
9. HTML and JSON reports are produced.
10. Failure diagnostics are retained according to the configured settings.

### Test isolation

Playwright creates isolated browser contexts for tests by default.

This helps prevent cookies, local storage and session data from unintentionally leaking between independent tests.

---

## 5. Reporting Architecture

The framework uses two complementary reporting formats.

### HTML reporting

The Playwright HTML reporter generates a detailed interactive report.

Default output:

```text
playwright-report/
```

It provides detailed information about:

- Executed test cases.
- Passed and failed tests.
- Test duration.
- Error details.
- Available execution diagnostics.

### JSON reporting

The JSON reporter provides structured execution data.

The workflow uploads the browser-specific `test-results/results.json` file separately.

This data is consumed by the dashboard generator.

### Failure diagnostics

The Playwright configuration retains:

- Screenshots on failure.
- Traces on failure.
- Videos on failure.

These diagnostics help investigate test failures and reproduce unexpected behaviour.

---

## 6. CI/CD Architecture — GitHub Actions

Workflow location:

```text
.github/workflows/typescript-playwright.yml
```

The workflow supports:

- Push events to `main` and `master`.
- Pull request events.
- Manual execution through `workflow_dispatch`.

### Regression execution strategy

GitHub Actions uses a matrix strategy to execute the same regression suite independently across three browser environments.

```yaml
strategy:
  fail-fast: false
  matrix:
    browser: [chromium, firefox, webkit]
```

This creates three independent jobs:

```text
                 GitHub Actions
                       |
             Regression Matrix
                       |
          +------------+------------+
          |            |            |
       Chromium      Firefox       WebKit
          |            |            |
       59 tests      59 tests     59 tests
          |            |            |
          +------------+------------+
                       |
                Upload Artifacts
```

### Regression job responsibilities

Each browser job:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs npm dependencies using `npm ci`.
4. Installs the required Playwright browser.
5. Executes TypeScript type checking.
6. Runs the selected browser regression suite.
7. Uploads HTML reports and diagnostics.
8. Uploads JSON test results.

The jobs run independently, allowing browser-specific failures to be identified.

---

## 7. Artifact Management

GitHub Actions artifacts preserve generated execution files between independent workflow jobs.

Each regression job uploads two browser-specific artifacts.

| Artifact | Contents |
|---|---|
| `playwright-report-chromium` | Chromium HTML report and diagnostics |
| `playwright-report-firefox` | Firefox HTML report and diagnostics |
| `playwright-report-webkit` | WebKit HTML report and diagnostics |
| `playwright-results-chromium` | Chromium JSON results |
| `playwright-results-firefox` | Firefox JSON results |
| `playwright-results-webkit` | WebKit JSON results |

Artifacts are configured with a 14-day retention period.

### Why separate artifacts?

GitHub Actions jobs run on independent runners.

A file generated in one job is not automatically available in another job.

Uploading artifacts allows the publishing job to retrieve the reports produced by the regression jobs without rerunning the tests.

---

## 8. Dynamic Dashboard Generation

The dashboard is generated using:

```text
scripts/generate-dashboard.js
```

This script uses Node.js built-in modules:

- `fs` for reading and writing files.
- `path` for constructing file paths.

### Dashboard generation process

1. The publishing job downloads the three browser-specific HTML report artifacts.
2. It downloads the three browser-specific JSON result artifacts.
3. The generator reads each browser's `results.json`.
4. It extracts the execution statistics.
5. It calculates aggregate passed, failed and skipped totals.
6. It calculates the overall pass rate.
7. It creates a browser-wise execution table.
8. It creates links to the corresponding HTML reports.
9. It writes the generated dashboard to `site/index.html`.

### Dashboard metrics

The dashboard displays:

| Metric | Description |
|---|---|
| Total Passed | Aggregate passed tests |
| Total Failed | Aggregate failed tests |
| Total Skipped | Aggregate skipped tests |
| Pass Rate | Passed tests divided by total executed tests |
| Flaky | Browser-specific flaky test count |
| Duration | Browser execution duration |
| Detailed Report | Link to browser-specific HTML report |

The dashboard uses actual Playwright JSON execution data rather than hardcoded test counts.

---

## 9. GitHub Pages Deployment

The final publishing job is responsible for creating and deploying the reporting website.

Its main responsibilities are:

1. Check out the repository.
2. Download the browser-specific HTML artifacts.
3. Download the JSON result artifacts.
4. Execute the dashboard generator.
5. Prepare the website directory.
6. Upload the website as a GitHub Pages artifact.
7. Deploy the artifact using GitHub Pages.

The deployment flow is:

```mermaid
flowchart TD
    A["Regression Jobs"] --> B["Upload Browser Artifacts"]
    B --> C["Publish Report Job"]
    C --> D["Download HTML Reports"]
    C --> E["Download JSON Results"]
    D --> F["Prepare Browser Report Folders"]
    E --> G["Generate Dashboard"]
    F --> H["Build Website"]
    G --> H
    H --> I["Upload Pages Artifact"]
    I --> J["Deploy to GitHub Pages"]
    J --> K["Public Automation Dashboard"]
```

### Public resources

- [Automation Dashboard](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/)
- [Chromium Report](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/chromium/)
- [Firefox Report](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/firefox/)
- [WebKit Report](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/webkit/)

The dashboard is published for eligible non-pull-request workflow runs.

---

## 10. Reliability and Maintainability Principles

The framework follows these engineering principles:

- Prefer locator-based interactions and web-first assertions.
- Keep selectors and reusable UI actions inside page objects.
- Use fixtures for reusable setup and dependencies.
- Maintain test isolation.
- Avoid unnecessary fixed waits.
- Keep environment configuration separate from test logic.
- Use strict TypeScript checking.
- Capture failure diagnostics.
- Keep generated reports and test artifacts out of source control.
- Use independent browser execution to identify compatibility issues.
- Generate dashboard metrics from actual test results.

---

## 11. Current Project Scope and Limitations

This framework focuses on UI automation for the public SauceDemo demonstration storefront.

It currently demonstrates:

- Functional UI regression testing.
- Cross-browser testing.
- Page Object Model.
- Reusable Playwright fixtures.
- Automated CI execution.
- HTML and JSON reporting.
- Artifact management.
- Public dashboard deployment.

It does not currently implement:

- Internal API automation.
- Real payment gateway integration.
- Backend service testing.
- Database validation.
- Production security testing.
- Performance or load testing.

These are separate testing capabilities and are not claimed as part of the current implementation.

---

## 12. Verified Execution Snapshot

One successful GitHub Actions execution demonstrated:

| Browser | Passed | Failed | Skipped |
|---|---:|---:|---:|
| Chromium | 59 | 0 | 0 |
| Firefox | 59 | 0 | 0 |
| WebKit | 59 | 0 | 0 |
| **Total** | **177** | **0** | **0** |

**Overall pass rate: 100%**

This is a snapshot of one successful execution, not a guarantee for subsequent runs.

---

## Conclusion

This framework demonstrates a structured approach to UI test automation using TypeScript and Playwright.

Beyond writing browser tests, it integrates reusable architecture, cross-browser execution, automated CI/CD, structured reporting, artifact management and public dashboard deployment.

The objective is to demonstrate practical SDET engineering skills, maintainability and the ability to build an automation framework that produces useful execution evidence.