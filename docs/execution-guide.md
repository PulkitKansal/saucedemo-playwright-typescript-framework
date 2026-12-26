# Execution Guide — SauceDemo TypeScript + Playwright

**Platform:** Windows 11  
**Terminal:** PowerShell  
**Runtime:** Node.js 22  
**Test Framework:** Playwright Test

This guide explains how to install, configure, execute and troubleshoot the SauceDemo TypeScript + Playwright automation framework.

---

## 1. Prerequisites

Install the following tools:

| Tool | Purpose |
|---|---|
| Node.js 22 LTS | JavaScript runtime |
| npm | Package and dependency management |
| Git | Source control |
| Visual Studio Code | Recommended development environment |

Verify the installations:

```powershell
node --version
npm --version
git --version
```

---

## 2. Clone the Repository

```powershell
git clone https://github.com/PulkitKansal/saucedemo-playwright-typescript-framework.git
```

Navigate to the project:

```powershell
cd saucedemo-playwright-typescript-framework
```

---

## 3. Install Dependencies

Install the exact dependency versions recorded in `package-lock.json`:

```powershell
npm ci
```

Install the Playwright browsers:

```powershell
npx playwright install
```

To install a particular browser only:

```powershell
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### Browser storage

Playwright browser binaries are stored in a shared browser cache by default on Windows.

Separate project dependencies do not necessarily require separate browser downloads. Playwright versions may require different browser revisions, so check the installed browser versions before assuming they can be reused.

---

## 4. Environment Configuration

The project supports environment-based configuration.

Copy the example configuration:

```powershell
Copy-Item .env.example .env
```

The default application URL is:

```text
https://www.saucedemo.com
```

The demo password is:

```text
secret_sauce
```

The base URL and password can be configured through environment variables.

Keep real credentials and local environment files out of source control. Never commit `.env`.

---

## 5. Running Tests

### Run the complete test suite

```powershell
npm test
```

This executes the configured browser projects.

### Execute individual browsers

Chromium:

```powershell
npm run test:chromium
```

Firefox:

```powershell
npm run test:firefox
```

WebKit:

```powershell
npm run test:webkit
```

### Additional execution modes

Smoke tests:

```powershell
npm run test:smoke
```

Headed execution:

```powershell
npm run test:headed
```

Playwright UI mode:

```powershell
npm run test:ui
```

TypeScript type checking:

```powershell
npm run typecheck
```

---

## 6. Run Specific Tests

### Run a particular specification

```powershell
npx playwright test tests/authentication.spec.ts
```

### Run a test by title

```powershell
npx playwright test -g "locked out user"
```

### Run a specific specification in