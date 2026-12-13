const path = require('path');
const { chromium } = require('@playwright/test');

const loginUrl =
  process.env.NEEVCLOUD_LOGIN_URL ||
  'https://console.ai.neevcloud.com/login';
const email = process.env.NEEVCLOUD_EMAIL;
const password = process.env.NEEVCLOUD_PASSWORD;
const profileDir = path.join(
  __dirname,
  '..',
  '.browser-profile'
);

function getEmailInput(page) {
  return page
    .locator(
      'input[type="email"], input[name="email"], input[placeholder*="email" i]'
    )
    .first();
}

function getPasswordInput(page) {
  return page
    .locator(
      'input[type="password"], input[name="password"], input[placeholder*="password" i]'
    )
    .first();
}

async function completeCloudflareVerification(page) {
  const signInButton = page.getByRole('button', {
    name: /sign in/i
  });
  await signInButton.waitFor({ state: 'visible' });

  if (await signInButton.isEnabled()) {
    return;
  }

  for (let attempt = 0; attempt < 24; attempt += 1) {
    await page.mouse.click(813, 590);
    await page.waitForTimeout(5_000);

    if (await signInButton.isEnabled()) {
      return;
    }
  }

  throw new Error(
    'Cloudflare verification did not complete. Complete the checkbox in the Chrome window and rerun.'
  );
}

async function waitForLoginForm(page) {
  const emailInput = getEmailInput(page);
  if (await emailInput.isVisible()) {
    return;
  }

  for (let attempt = 0; attempt < 12; attempt += 1) {
    await page.mouse.click(813, 590);
    await page.waitForTimeout(5_000);
    if (await emailInput.isVisible()) {
      return;
    }
  }

  throw new Error(
    'Login form did not appear after Cloudflare verification.'
  );
}

async function main() {
  if (!email || !password) {
    throw new Error(
      'Set NEEVCLOUD_EMAIL and NEEVCLOUD_PASSWORD before running.'
    );
  }

  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: false,
    viewport: { width: 1440, height: 900 },
    timeout: 30_000
  });

  try {
    const page = context.pages()[0] || await context.newPage();
    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1_500);
    await waitForLoginForm(page);

    await getEmailInput(page).fill(email);
    await getPasswordInput(page).fill(password);
    await completeCloudflareVerification(page);

    const signInButton = page.getByRole('button', {
      name: /sign in/i
    });
    await signInButton.waitFor({ state: 'visible' });
    await signInButton.click();

    await page.waitForURL(
      (url) => !url.pathname.endsWith('/login'),
      { timeout: 120_000 }
    );

    await page.goto(
      'https://console.ai.neevcloud.com/ai-inference/model-api',
      { waitUntil: 'domcontentloaded' }
    );
    await page
      .locator('input[placeholder="Search models"]')
      .waitFor({ state: 'visible', timeout: 120_000 });

    console.log('Flow completed:', page.url());
  } finally {
    await context.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
