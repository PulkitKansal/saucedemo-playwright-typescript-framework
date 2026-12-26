
const fs = require("fs");
const path = require("path");

const browsers = ["chromium", "firefox", "webkit"];

function readReport(browser) {
  const reportPath = path.join(
    "reports",
    browser,
    "results.json"
  );

  if (!fs.existsSync(reportPath)) {
    return {
      browser,
      available: false
    };
  }

  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const stats = report.stats;

  return {
    browser,
    available: true,
    passed: stats.expected,
    failed: stats.unexpected,
    skipped: stats.skipped,
    flaky: stats.flaky,
    duration: Math.round(stats.duration / 1000)
  };
}

const results = browsers.map(readReport);

const totalPassed = results.reduce(
  (sum, result) => sum + (result.passed || 0), 0
);

const totalFailed = results.reduce(
  (sum, result) => sum + (result.failed || 0), 0
);

const totalSkipped = results.reduce(
  (sum, result) => sum + (result.skipped || 0), 0
);

const totalExecuted = totalPassed + totalFailed + totalSkipped;

const passRate = totalExecuted
  ? ((totalPassed / totalExecuted) * 100).toFixed(1)
  : "0.0";

const rows = results.map(result => `
  <tr>
    <td>${result.browser.toUpperCase()}</td>
    <td>${result.available ? result.passed : "—"}</td>
    <td>${result.available ? result.failed : "—"}</td>
    <td>${result.available ? result.skipped : "—"}</td>
    <td>${result.available ? result.duration + "s" : "—"}</td>
    <td>
      ${result.available
        ? `<a href="${result.browser}/index.html">Open report</a>`
        : "Not available"}
    </td>
  </tr>
`).join("");

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SauceDemo | SDET Automation Dashboard</title>
<style>
body { font-family: Arial, sans-serif; background:#f4f6fa; color:#172033; margin:0; padding:35px; }
main { max-width:1050px; margin:auto; }
header, .card, table { background:white; border-radius:12px; padding:22px; margin-bottom:20px; }
h1 { margin-bottom:8px; }
.cards { display:grid; grid-template-columns:repeat(4,1fr); gap:15px; }
.card { margin:0; }
.number { font-size:32px; font-weight:bold; margin-top:10px; }
table { width:100%; border-collapse:collapse; }
th,td { padding:15px; text-align:left; border-bottom:1px solid #e5e7eb; }
th { background:#f8fafc; }
a { color:#2563eb; text-decoration:none; font-weight:bold; }
footer { color:#64748b; margin-top:25px; }
@media(max-width:700px) {
  body { padding:15px; }
  .cards { grid-template-columns:repeat(2,1fr); }
  table { font-size:13px; }
}
</style>
</head>
<body>
<main>
<header>
  <h1>SauceDemo Automation Dashboard</h1>
  <p>Playwright + TypeScript | Cross-browser regression testing</p>
  <p>Execution summary from GitHub Actions</p>
</header>

<section class="cards">
  <div class="card"><div>Total Passed</div><div class="number">${totalPassed}</div></div>
  <div class="card"><div>Total Failed</div><div class="number">${totalFailed}</div></div>
  <div class="card"><div>Total Skipped</div><div class="number">${totalSkipped}</div></div>
  <div class="card"><div>Pass Rate</div><div class="number">${passRate}%</div></div>
</section>

<section class="card">
<h2>Browser Execution Results</h2>
<table>
<thead>
<tr><th>Browser</th><th>Passed</th><th>Failed</th><th>Skipped</th><th>Duration</th><th>Report</th></tr>
</thead>
<tbody>${rows}</tbody>
</table>
</section>

<footer>
  Generated automatically from Playwright JSON reports.
</footer>
</main>
</body>
</html>
`;

fs.mkdirSync("site", { recursive: true });
fs.writeFileSync("site/index.html", html);

console.log("Dashboard generated successfully.");

