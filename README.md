# NeevCloud Model API Automation

Playwright automation for the NeevCloud login flow, Model API page, and
AI Model Playground. The project also contains the 25 Model API assessment
test cases in an Excel workbook.

## Project files

- `tests/model-api-flow.spec.js` - Playwright login and Model API UI tests
- `scripts/run-model-api-flow.js` - Persistent Chrome flow for login and
  Model API navigation
- `scripts/generate-test-cases.js` - Generates or updates the Excel test
  cases
- `Model_API_Assessment_TestCases.xlsx` - 25 assessment cases and their
  recorded results
- `playwright.config.js` - Playwright browser, reporter, and timeout settings
- `playwright-report/` - HTML Playwright report
- `test-results/` - Failure traces, screenshots, and videos

## Requirements

- Node.js 18 or newer
- npm
- Google Chrome
- A valid NeevCloud account

## Install

```powershell
npm install
npx playwright install chromium
```

## Configure credentials

Set credentials in the current PowerShell session:

```powershell
$env:NEEVCLOUD_EMAIL = "your-email@example.com"
$env:NEEVCLOUD_PASSWORD = "your-password"
```

Do not commit real credentials to source files.

The default login URL is:

```text
https://console.ai.neevcloud.com/login
```

Override it when needed:

```powershell
$env:NEEVCLOUD_LOGIN_URL = "https://console.ai.neevcloud.com/login"
```

## Run the Playwright suite

Run in headed mode so the browser UI is visible:

```powershell
npm test -- --headed
```

Run only the Model API flow:

```powershell
npm run test:flow -- --headed
```

The test configuration uses Chrome and one worker. It runs headless by default.
Set `HEADLESS=false` to use headed mode without passing `--headed`:

```powershell
$env:HEADLESS = "false"
npm test
```

## Run the persistent Chrome flow

The persistent flow keeps browser profile state in `.browser-profile`:

```powershell
npm run flow:persistent
```

This flow requires `NEEVCLOUD_EMAIL` and `NEEVCLOUD_PASSWORD`. It opens Chrome,
logs in, navigates to the Model API page, and waits for the model search
control.

## Open the site directly

If the browser already has an authenticated NeevCloud session, open the Model
API page directly:

```text
https://console.ai.neevcloud.com/ai-inference/model-api
```

The Playground is available at:

```text
https://console.ai.neevcloud.com/ai-inference/playground
```

Direct navigation skips the login screen only when a valid session already
exists.

## 25-case assessment

`Model_API_Assessment_TestCases.xlsx` contains the 25 cases in the
`Model_API_Test_Cases` sheet:

- API_001 to API_006: prompt execution and validation
- API_007 to API_014: malformed input, authentication, rate, and concurrency
- API_015 to API_019: token limits, large prompts, special characters, and
  Unicode
- API_020 to API_021: XSS and SQL injection payload handling
- API_022 to API_025: copy, reset, temperature, and top-p behavior

The workbook's `Test Results` and `comment` columns store the final result
and evidence summary. The latest run recorded 24 passed and 1 failed:

- `API_013` failed because 105 rapid requests returned `200`; no `429`
  response was observed.

## Regenerate the workbook

The workbook-generation script updates the UI flow test sheet:

```powershell
npm run generate:test-cases
```

This script does not overwrite the recorded API test results in the
`Model_API_Test_Cases` sheet.

## Reports

After a Playwright run:

- Open `playwright-report/index.html` for the HTML report.
- Inspect `test-results/` for failure screenshots, traces, and videos.

When Cloudflare presents a security challenge, run in headed mode and complete
the challenge in the visible Chrome window.
