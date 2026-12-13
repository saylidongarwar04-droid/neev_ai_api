const path = require('path');
const ExcelJS = require('exceljs');

const workbookPath = path.join(
  __dirname,
  '..',
  'Model_API_Assessment_TestCases.xlsx'
);

const testCases = [
  ['UI_001', 'Login page', 'Login page loads', 'User is signed out', 'Open https://console.ai.neevcloud.com', 'N/A', 'Login page, email/password fields, Sign In button, and social login options are visible', 'High', 'Smoke', 'Automated', 'login page exposes email and password controls'],
  ['UI_002', 'Login page', 'Valid login', 'Valid account credentials', 'Enter valid email and password; click Sign In', 'Valid email/password', 'Dashboard opens and authenticated session is created', 'Critical', 'Positive', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_003', 'Login page', 'Invalid email format', 'User is signed out', 'Enter invalid email format and valid password; click Sign In', 'bad-email', 'Inline validation or error message appears; login is blocked', 'High', 'Negative', 'Manual', ''],
  ['UI_004', 'Login page', 'Invalid password', 'Valid email', 'Enter valid email and incorrect password; click Sign In', 'Incorrect password', 'Authentication error appears and dashboard is not opened', 'Critical', 'Negative', 'Manual', ''],
  ['UI_005', 'Login page', 'Empty email', 'User is signed out', 'Leave email empty; enter password; click Sign In', 'Email blank', 'Email is marked required and login is blocked', 'High', 'Negative', 'Manual', ''],
  ['UI_006', 'Login page', 'Empty password', 'User is signed out', 'Enter email; leave password empty; click Sign In', 'Password blank', 'Password is marked required and login is blocked', 'High', 'Negative', 'Manual', ''],
  ['UI_007', 'Login page', 'Both fields empty', 'User is signed out', 'Leave email/password blank; click Sign In', 'Both blank', 'Required-field validation appears and login is blocked', 'High', 'Negative', 'Manual', ''],
  ['UI_008', 'Login page', 'Whitespace email', 'User is signed out', 'Enter spaces before/after email; click Sign In', '  user@example.com  ', 'Input is trimmed or rejected without authentication', 'Medium', 'Negative', 'Manual', ''],
  ['UI_009', 'Login page', 'Password masking', 'User is signed out', 'Enter a password', 'Password text', 'Password characters are masked by default', 'Medium', 'UI', 'Manual', ''],
  ['UI_010', 'Login page', 'Show/hide password', 'User is signed out', 'Enter password; click eye icon', 'Password text', 'Password visibility toggles correctly', 'Medium', 'UI', 'Manual', ''],
  ['UI_011', 'Login page', 'Forgot password link', 'User is signed out', 'Click Forgot password?', 'N/A', 'Password recovery flow/page opens', 'Medium', 'Navigation', 'Manual', ''],
  ['UI_012', 'Login page', 'Continue with Google', 'User is signed out', 'Click Continue with Google', 'N/A', 'Google authentication flow opens', 'Medium', 'External', 'Manual', ''],
  ['UI_013', 'Login page', 'Continue with GitHub', 'User is signed out', 'Click Continue with GitHub', 'N/A', 'GitHub authentication flow opens', 'Medium', 'External', 'Manual', ''],
  ['UI_014', 'Login page', 'Sign-up link', 'User is signed out', 'Click Sign up', 'N/A', 'Registration flow/page opens', 'Medium', 'Navigation', 'Manual', ''],
  ['UI_015', 'Login page', 'Terms and privacy links', 'User is signed out', 'Click Terms of Service and Privacy Policy', 'N/A', 'Correct policy pages open', 'Low', 'Navigation', 'Manual', ''],
  ['UI_016', 'Login page', 'Cloudflare validation', 'User is signed out', 'Complete the security check if shown', 'Security challenge', 'Security check completes and Sign In remains usable', 'Medium', 'Security', 'Manual', ''],
  ['UI_017', 'Dashboard', 'Dashboard loads after login', 'Valid login completed', 'Observe dashboard after Sign In', 'N/A', 'Dashboard displays Welcome to NeevCloud and the signed-in account', 'Critical', 'Smoke', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_018', 'Dashboard', 'Dashboard summary cards', 'Dashboard loaded', 'Observe Running now, Spend this month, and Credit balance', 'N/A', 'Summary cards display expected labels and values', 'Medium', 'UI', 'Manual', ''],
  ['UI_019', 'Dashboard', 'Start building cards', 'Dashboard loaded', 'Observe service cards', 'N/A', 'GPU AI Service, VM Service, AI Inference, Agentic Studio, Model API, and AI Templates are visible', 'Medium', 'UI', 'Manual', ''],
  ['UI_020', 'Dashboard', 'Model API card visibility', 'Dashboard loaded', 'Locate the Model API card', 'N/A', 'Model API card is visible with description and Get an API key link', 'High', 'UI', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_021', 'Dashboard', 'Model API card navigation', 'Dashboard loaded', 'Click Get an API key or Model API card', 'N/A', 'User is redirected to the Model API page', 'Critical', 'Navigation', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_022', 'Dashboard', 'Sidebar Model API navigation', 'Dashboard loaded', 'Click Model API in the left navigation', 'N/A', 'Model API page opens and sidebar item is active', 'Critical', 'Navigation', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_023', 'Dashboard', 'Direct Model API URL with session', 'Authenticated session', 'Open /ai-inference/model-api directly', 'Authenticated session', 'Model API page opens without login prompt', 'High', 'Navigation', 'Manual', ''],
  ['UI_024', 'Dashboard', 'Direct Model API URL without session', 'User is signed out', 'Open /ai-inference/model-api directly', 'No session', 'User is redirected to login', 'Critical', 'Security', 'Manual', ''],
  ['UI_025', 'Model API page', 'Model API page loads', 'Authenticated session', 'Open Model API page', 'N/A', 'Page loads without errors and Model API heading/breadcrumb is visible', 'Critical', 'Smoke', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_026', 'Model API page', 'Model list visibility', 'Model API page loaded', 'Observe model list', 'N/A', 'Available models and pricing details are displayed', 'High', 'UI', 'Automated', 'valid credentials open dashboard and Model API page'],
  ['UI_027', 'Model API page', 'Search models', 'Model API page loaded', 'Enter a known model name in Search models', 'Gemma', 'Matching model rows are shown', 'High', 'Functional', 'Manual', ''],
  ['UI_028', 'Model API page', 'Search no results', 'Model API page loaded', 'Enter a non-existent model name', 'zzzz-no-model', 'No-results message or empty list is shown', 'Medium', 'Negative', 'Manual', ''],
  ['UI_029', 'Model API page', 'All filter', 'Model API page loaded', 'Click All', 'All', 'All available models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_030', 'Model API page', 'Text filter', 'Model API page loaded', 'Click Text', 'Text', 'Only text models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_031', 'Model API page', 'Multimodal filter', 'Model API page loaded', 'Click Multimodal', 'Multimodal', 'Only multimodal models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_032', 'Model API page', 'Coding filter', 'Model API page loaded', 'Click Coding', 'Coding', 'Only coding models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_033', 'Model API page', 'Reasoning filter', 'Model API page loaded', 'Click Reasoning', 'Reasoning', 'Only reasoning models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_034', 'Model API page', 'Agentic filter', 'Model API page loaded', 'Click Agentic', 'Agentic', 'Only agentic models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_035', 'Model API page', 'Long context filter', 'Model API page loaded', 'Click Long context', 'Long context', 'Only long-context models are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_036', 'Model API page', 'Parameters filter', 'Model API page loaded', 'Select a parameter range', '100M - 500B', 'Models matching the selected parameter range are shown', 'Medium', 'Functional', 'Manual', ''],
  ['UI_037', 'Model API page', 'Sort models', 'Model API page loaded', 'Change sort option', 'Most Recent', 'Models are reordered according to selected sort option', 'Medium', 'Functional', 'Manual', ''],
  ['UI_038', 'Model API page', 'Model details panel', 'Model API page loaded', 'Select a model row', 'Gemma 4 3B', 'Details panel shows model ID, parameters, task, capabilities, and pricing', 'High', 'Functional', 'Manual', ''],
  ['UI_039', 'Model API page', 'Copy model ID', 'Model details panel visible', 'Click copy icon beside Model ID', 'Gemma model ID', 'Model ID is copied and confirmation is displayed', 'Medium', 'Functional', 'Manual', ''],
  ['UI_040', 'Model API page', 'Pricing display', 'Model details panel visible', 'Observe input/output token pricing', 'N/A', 'Input and output pricing are displayed in the expected currency/unit', 'High', 'UI', 'Manual', ''],
  ['UI_041', 'Model API page', 'Responsive layout', 'Model API page loaded', 'Resize viewport to tablet/mobile width', 'Responsive widths', 'Controls and model details remain usable without overlap', 'Medium', 'Responsive', 'Manual', ''],
  ['UI_042', 'Session', 'Session expiration', 'Authenticated session expires', 'Return to Model API after session timeout', 'Expired session', 'User is redirected to login or re-authentication prompt', 'Critical', 'Security', 'Manual', '']
];

function styleHeader(row) {
  row.height = 28;
  row.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF008E7A' }
    };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = {
      bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } }
    };
  });
}

function styleDataSheet(sheet) {
  sheet.views = [{ state: 'frozen', ySplit: 1 }];
  sheet.autoFilter = {
    from: 'A1',
    to: `M${sheet.rowCount}`
  };
  sheet.eachRow((row, rowNumber) => {
    row.height = rowNumber === 1 ? 28 : 52;
    row.eachCell((cell) => {
      cell.alignment = {
        vertical: 'top',
        wrapText: true
      };
      cell.border = {
        bottom: { style: 'hair', color: { argb: 'FFD9E2E8' } }
      };
    });
  });
  styleHeader(sheet.getRow(1));
}

async function main() {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(workbookPath);

  const sheetName = 'UI_Flow_Test_Cases';
  if (workbook.getWorksheet(sheetName)) {
    workbook.removeWorksheet(workbook.getWorksheet(sheetName).id);
  }

  const sheet = workbook.addWorksheet(sheetName, {
    views: [{ state: 'frozen', ySplit: 1 }]
  });

  const headers = [
    'Test Case ID',
    'Scenario',
    'Test Case',
    'Preconditions',
    'Test Steps',
    'Test Data',
    'Expected Result',
    'Priority',
    'Type',
    'Automation Status',
    'Automation Test',
    'Actual Result',
    'Defect ID'
  ];
  sheet.addRow(headers);
  testCases.forEach((row) => sheet.addRow(row));

  sheet.columns = [
    { width: 14 }, { width: 18 }, { width: 28 }, { width: 26 },
    { width: 48 }, { width: 24 }, { width: 52 }, { width: 12 },
    { width: 16 }, { width: 20 }, { width: 44 }, { width: 28 },
    { width: 14 }
  ];
  styleDataSheet(sheet);

  const guideName = 'Automation_Guide';
  if (workbook.getWorksheet(guideName)) {
    workbook.removeWorksheet(workbook.getWorksheet(guideName).id);
  }

  const guide = workbook.addWorksheet(guideName);
  guide.columns = [{ width: 28 }, { width: 92 }];
  guide.addRow(['NeevCloud Automation Guide', '']);
  guide.addRow(['Step', 'Instruction']);
  guide.addRow(['1', 'Run npm install in this project']);
  guide.addRow(['2', 'Run npx playwright install chromium']);
  guide.addRow([
    '3',
    'Set NEEVCLOUD_EMAIL and NEEVCLOUD_PASSWORD in your terminal'
  ]);
  guide.addRow([
    '4',
    'Run npm run test:flow to automate login → dashboard → Model API'
  ]);
  guide.addRow([
    'Optional',
    'Set NEEVCLOUD_LOGIN_URL to override the default login URL'
  ]);
  guide.addRow([
    'Cloudflare',
    'If a security check appears, run in headed mode and set NEEVCLOUD_MANUAL_CLOUDFLARE=1'
  ]);
  guide.addRow([
    'Security',
    'Do not store real credentials in source code or the workbook'
  ]);
  guide.addRow([
    'Reports',
    'Playwright writes HTML results to playwright-report and failure evidence to test-results'
  ]);
  guide.getRow(1).height = 32;
  guide.getRow(1).eachCell((cell) => {
    cell.font = { bold: true, size: 16, color: { argb: 'FFFFFFFF' } };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF008E7A' }
    };
  });
  guide.mergeCells('A1:B1');
  styleHeader(guide.getRow(2));
  guide.eachRow((row, rowNumber) => {
    if (rowNumber > 2) {
      row.height = 34;
      row.eachCell((cell) => {
        cell.alignment = { vertical: 'top', wrapText: true };
      });
    }
  });

  await workbook.xlsx.writeFile(workbookPath);
  console.log(`Updated ${workbookPath}`);
  console.log(`Added ${testCases.length} UI flow test cases`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
