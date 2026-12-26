# SauceDemo — TypeScript + Playwright SDET Automation Framework

<p align="center">
  <img src="https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright" alt="Playwright TypeScript">
  <img src="https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript" alt="Strict TypeScript">
  <img src="https://img.shields.io/badge/Browsers-Chromium%20%7C%20Firefox%20%7C%20WebKit-orange" alt="Cross-browser testing">
  <img src="https://github.com/PulkitKansal/saucedemo-playwright-typescript-framework/actions/workflows/typescript-playwright.yml/badge.svg" alt="GitHub Actions CI">
</p>

**TypeScript | Playwright Test | Page Object Model | Fixtures | GitHub Actions | GitHub Pages | Cross-browser Testing**

A portfolio-ready UI automation framework built using TypeScript and Playwright Test to validate the public [SauceDemo](https://www.saucedemo.com/) application.

The framework contains **59 automated test scenarios** covering authentication, inventory, shopping cart, checkout and navigation. It executes independently across Chromium, Firefox and WebKit, with automated CI execution and a publicly accessible reporting dashboard.

> **Project scope:** This framework validates behaviour exposed through the public demo UI. It does not claim to test internal APIs, real payment processing, backend services or production security controls.

---

## Live Project

| Resource | Link |
|---|---|
| **Live Automation Dashboard** | [View Dashboard](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/) |
| GitHub Repository | [Source Code](https://github.com/PulkitKansal/saucedemo-playwright-typescript-framework) |
| Chromium HTML Report | [View Report](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/chromium/) |
| Firefox HTML Report | [View Report](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/firefox/) |
| WebKit HTML Report | [View Report](https://pulkitkansal.github.io/saucedemo-playwright-typescript-framework/webkit/) |

### Latest verified cross-browser execution

The successful GitHub Actions run demonstrated:

| Browser | Passed | Failed | Skipped |
|---|---:|---:|---:|
| Chromium | 59 | 0 | 0 |
| Firefox | 59 | 0 | 0 |
| WebKit | 59 | 0 | 0 |
| **Total** | **177** | **0** | **0** |

**Pass rate: 100%**

These figures represent a verified execution, not a guarantee that every future run will produce the same result.

---

## Key Features

- Strict TypeScript configuration.
- Page Object Model for maintainable page interactions.
- Reusable Playwright fixtures.
- 59 automated UI test scenarios.
- Chromium, Firefox and WebKit browser coverage.
- Web-first assertions and automatic waiting.
- Configurable base URL and environment variables.
- Playwright HTML reports.
- JSON test results for automated reporting.
- Failure screenshots, traces and video retention.
- GitHub Actions matrix-based cross-browser execution.
- Automated artifact upload and download.
- Dynamic dashboard generated from actual Playwright JSON results.
- Public dashboard deployment using GitHub Pages.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Programming language |
| Playwright Test | Browser automation and test runner |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Page Object Model | Test architecture |
| Playwright Fixtures | Reusable test setup |
| GitHub Actions | CI/CD automation |
| GitHub Pages | Public dashboard hosting |
| HTML Reporter | Detailed test execution reports |
| JSON Reporter | Structured test execution data |

---

## Framework Architecture

The framework separates test specifications, reusable fixtures, page objects and reporting responsibilities.

```mermaid
flowchart TD
    A["Playwright Test Specifications"] --> B["Reusable Test Fixtures"]
    B --> C["Page Object Model"]
    C --> D["SauceDemo Web Application"]
    D --> E["Playwright Assertions"]
    E --> F["HTML and JSON Reports"]
    F --> G["GitHub Actions"]
    G --> H["Upload Test Artifacts"]
    H --> I["Dashboard Generator"]
    I --> J["GitHub Pages"]
    J --> K["Public Automation Dashboard"]
```

### Execution and reporting flow

1. Playwright loads the test specifications.
2. Fixtures initialise the required application and page objects.
3. Page objects perform interactions with SauceDemo.
4. Playwright assertions validate the expected behaviour.
5. HTML and JSON reports are generated.
6. GitHub Actions uploads browser-specific reports and diagnostics.
7. The publishing job downloads the reports.
8. The dashboard generator reads the JSON execution results.
9. GitHub Pages publishes the dashboard and individual HTML reports.

For additional implementation details, see [Framework Architecture](docs/framework-architecture.md).

---

## Project Structure

```text
saucedemo-playwright-typescript/
│
├── .github/
│   └── workflows/
│       └── typescript-playwright.yml
│
├── docs/
│   ├── execution-guide.md
│   ├── framework-architecture.md
│   └── test-cases.md
│
├── scripts/
│   └── generate-dashboard.js
│
├── src/
│   ├── fixtures/
│   │   └── test.ts
│   │
│   └── pages/
│       ├── app.ts
│       ├── base.page.ts
│       ├── login.page.ts
│       ├── inventory.page.ts
│       ├── cart.page.ts
│       └── checkout.page.ts
│
├── tests/
│   ├── authentication.spec.ts
│   ├── inventory-products.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── navigation-session.spec.ts
│
├── test-data/
│   └── test-cases.csv
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

Generated folders such as `playwright-report/`, `test-results/`, `json-results/` and `site/` are excluded from Git where configured. They are generated during test execution or dashboard publishing.

---

## Test Coverage

The framework covers five major functional areas.

| Test Area | Scenarios | Coverage |
|---|---:|---|
| Authentication | 15 | Valid and invalid login, locked user, validation and login controls |
| Inventory & Products | 15 | Product listing, sorting, product details and cart interactions |
| Shopping Cart | 8 | Adding, removing and validating cart items |
| Checkout | 13 | Customer information, validation and order confirmation |
| Navigation & Session | 8 | Navigation, logout and session behaviour |
| **Total** | **59** | **UI regression scenarios** |

The complete scenario list is maintained in [Test Cases Documentation](docs/test-cases.md).

---

## Installation and Setup

### Prerequisites

- Node.js 22
- npm
- Git
- Visual Studio Code or another TypeScript-compatible editor

### 1. Clone the repository

```powershell
git clone https://github.com/PulkitKansal/saucedemo-playwright-typescript-framework.git
```

### 2. Navigate to the project

```powershell
cd saucedemo-playwright-typescript-framework
```

### 3. Install dependencies

```powershell
npm ci
```

### 4. Install Playwright browsers

```powershell
npx playwright install
```

### 5. Configure environment variables (optional)

```powershell
Copy-Item .env.example .env
```

The framework supports environment-based configuration for the application URL and password.

Do not commit real credentials or secret values.

---

## Test Execution

### Run all browser projects

```powershell
npm test
```

### Run individual browsers

```powershell
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Run smoke tests

```powershell
npm run test:smoke
```

### Run headed tests

```powershell
npm run test:headed
```

### Open Playwright UI mode

```powershell
npm run test:ui
```

### Run TypeScript type checking

```powershell
npm run typecheck
```

For detailed execution instructions, see [Execution Guide](docs/execution-guide.md).

---

## Test Reporting

### Local HTML report

After executing tests, generate and open the Playwright HTML report:

```powershell
npm run test:report
```

The report is generated locally in:

```text
playwright-report/
```

### GitHub Actions reports

Each browser execution uploads its own HTML report and diagnostic files as a downloadable GitHub Actions artifact.

The artifacts are retained for 14 days according to the workflow configuration.

### Public reporting dashboard

The publishing job:

1. Downloads the three browser-specific HTML report artifacts.
2. Downloads the three JSON test result artifacts.
3. Generates a dashboard using `scripts/generate-dashboard.js`.
4. Creates separate browser report directories.
5. Uploads the generated website to GitHub Pages.

The dashboard displays:

- Total passed tests.
- Total failed tests.
- Total skipped tests.
- Overall pass rate.
- Browser-wise execution statistics.
- Flaky test counts.
- Browser execution durations.
- Links to individual HTML reports.

The dashboard is regenerated on each eligible push workflow run.

---

## CI/CD — GitHub Actions

The project uses a GitHub Actions workflow:

```text
.github/workflows/typescript-playwright.yml
```

### Workflow triggers

- Push to `main` or `master`.
- Pull request events.
- Manual execution using `workflow_dispatch`.

### Browser execution strategy

A matrix strategy runs three independent browser jobs:

```text
Regression
   |
   |-- Chromium
   |-- Firefox
   |-- WebKit
   |
   v
Publish Playwright Reports
   |
   v
Generate Dashboard
   |
   v
Deploy to GitHub Pages
```

Each regression job:

- Checks out the repository.
- Sets up Node.js.
- Installs npm dependencies.
- Installs the required browser.
- Performs TypeScript type checking.
- Executes the selected browser test suite.
- Uploads HTML reports, diagnostics and JSON results.

The publishing job runs after the regression jobs and publishes the reporting website for eligible non-pull-request runs.

---

## Related Project

The companion implementation uses Python and Playwright with equivalent functional coverage.

**[SauceDemo Python + Playwright Automation Framework](https://github.com/PulkitKansal/saucedemo-playwright-python-framework)**

Both projects demonstrate different language implementations of browser automation against the same demo application.

---

## Author

**Pulkit Kansal**  
SDET | QA Automation | Playwright | TypeScript | Python

GitHub: [PulkitKansal](https://github.com/PulkitKansal)

---

*This is an independent portfolio project built for demonstrating software testing and automation engineering practices using a public demo application.*