# SauceDemo — Complete TypeScript + Playwright UI Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)
![CI](https://github.com/PulkitKansal/saucedemo-playwright-typescript-framework/actions/workflows/typescript-playwright.yml/badge.svg)

**TypeScript | Playwright Test | Page Object Model | GitHub Actions | Chromium | Firefox | WebKit**

A portfolio-ready UI regression framework for the public SauceDemo demo storefront. It mirrors the 59-scenario coverage of the companion Python + Playwright framework while using TypeScript, Playwright Test fixtures and web-first assertions.

> **Scope:** This project automates behaviour exposed by the public demo UI. It does not claim to test internal APIs, real payment processing, backend services or production security controls.

## Highlights
- Strict TypeScript configuration
- Page Object Model with reusable page classes
- 59 test scenarios across authentication, inventory, cart, checkout and navigation
- Chromium, Firefox and WebKit projects
- Playwright HTML reporting
- Failure screenshots, traces and video retention
- GitHub Actions browser matrix and downloadable CI artifacts
- Environment-based base URL and password configuration

## Project structure
```text
saucedemo-playwright-typescript/
├── .github/workflows/typescript-playwright.yml
├── docs/
│   ├── execution-guide.md
│   ├── framework-architecture.md
│   └── test-cases.md
├── src/
│   ├── fixtures/test.ts
│   └── pages/
│       ├── app.ts
│       ├── base.page.ts
│       ├── login.page.ts
│       ├── inventory.page.ts
│       ├── cart.page.ts
│       └── checkout.page.ts
├── tests/
│   ├── authentication.spec.ts
│   ├── inventory-products.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── navigation-session.spec.ts
├── test-data/test-cases.csv
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Setup
Requirements: Node.js 22 LTS and npm.

```powershell
npm install
npx playwright install
```

Optional environment configuration:
```powershell
Copy-Item .env.example .env
```

## Execute
```powershell
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:smoke
npm run test:headed
npm run test:ui
npm run typecheck
```

## HTML report
After a run:
```powershell
npm run test:report
```
The HTML report is generated locally in `playwright-report/`. GitHub Actions uploads each browser's report and diagnostics as an artifact. Generated reports are intentionally excluded from Git.

## Test coverage
| Area | Scenarios |
|---|---:|
| Authentication | 15 |
| Inventory & products | 15 |
| Cart | 8 |
| Checkout | 13 |
| Navigation & session | 8 |
| **Total** | **59** |

See [`docs/test-cases.md`](docs/test-cases.md), [`docs/framework-architecture.md`](docs/framework-architecture.md) and [`docs/execution-guide.md`](docs/execution-guide.md).

## CI/CD
Pushes and pull requests trigger GitHub Actions. Chromium, Firefox and WebKit run as independent jobs. CI type-checks the project, executes the selected browser suite and uploads HTML reports and diagnostics. The badge becomes meaningful after the workflow has run in the published repository.

## Author
**Pulkit Kansal** — SDET / Test Automation

Companion project: [SauceDemo Python + Playwright Framework](https://github.com/PulkitKansal/saucedemo-playwright-python-framework)
