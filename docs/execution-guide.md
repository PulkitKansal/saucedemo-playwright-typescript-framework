# Execution Guide (Windows 11 / PowerShell)

## Prerequisites
- Node.js 22 LTS (npm included)
- Git
- VS Code (recommended)

Check versions:
```powershell
node --version
npm --version
git --version
```

## Install
```powershell
npm install
npx playwright install
```

Copy `.env.example` to `.env` if you need to override settings. Default URL is `https://www.saucedemo.com` and default demo password is `secret_sauce`.

## Run tests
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

Show the HTML report:
```powershell
npm run test
npm run test:report
```

Run one spec:
```powershell
npx playwright test tests/authentication.spec.ts
```

Run one test by title:
```powershell
npx playwright test -g "locked out user"
```

## CI
GitHub Actions runs `npm install`, installs the matrix browser, performs TypeScript type checking, runs the suite and uploads the HTML report plus diagnostics as downloadable artifacts. CI reports are not committed to the repository.

## Troubleshooting
- If a browser executable is missing: `npx playwright install`
- If dependencies are inconsistent: delete `node_modules` and run `npm install`
- If the public demo is slow: inspect the trace and rerun the affected test; do not weaken assertions just to obtain a green build.
- If the HTML report is not present after a failed run, inspect `test-results/` and the GitHub Actions artifact.
