const { test, expect } = require('@playwright/test');

const loginUrl =
  process.env.NEEVCLOUD_LOGIN_URL ||
  'https://console.ai.neevcloud.com/login';
const email = process.env.NEEVCLOUD_EMAIL;
const password = process.env.NEEVCLOUD_PASSWORD;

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

async function openLoginPage(page) {
  await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1_500);

  const cloudflareChallenge = page.getByText(
    /performing security verification/i
  );
  const verificationWidget = page.locator(
    'input[type="checkbox"], [role="checkbox"]'
  );

  if (await cloudflareChallenge.isVisible()) {
    await page.mouse.click(309, 330);
    await expect(cloudflareChallenge).toBeHidden({ timeout: 120_000 });
  } else if ((await verificationWidget.count()) > 0) {
    await page.mouse.click(817, 565);
    await expect(
      page.getByRole('button', { name: /sign in/i })
    ).toBeEnabled({ timeout: 120_000 });
  }

  await expect(
    page.getByText(/welcome to neevcloud/i).first()
  ).toBeVisible();
  await expect(getEmailInput(page)).toBeVisible();
  await expect(getPasswordInput(page)).toBeVisible();
}

async function signIn(page, userEmail, userPassword) {
  await getEmailInput(page).fill(userEmail);
  await getPasswordInput(page).fill(userPassword);

  const signInButton = page.getByRole('button', { name: /sign in/i });
  if (!(await signInButton.isEnabled())) {
    for (let attempt = 0; attempt < 12; attempt += 1) {
      await page.mouse.click(813, 590);
      await page.waitForTimeout(5_000);
      if (await signInButton.isEnabled()) {
        break;
      }
    }
    await expect(signInButton).toBeEnabled({ timeout: 120_000 });
  }

  await signInButton.click();
}

async function clickModelApi(page) {
  const sidebarModelApi = page
    .locator('aside, nav')
    .getByText('Model API', { exact: true });

  if ((await sidebarModelApi.count()) > 0) {
    await sidebarModelApi.first().click();
    return;
  }

  await page
    .getByText('Model API', { exact: true })
    .last()
    .click();
}

test.describe('NeevCloud login to Model API flow', () => {
  test('login page exposes email and password controls', async ({ page }) => {
    await openLoginPage(page);
  });

  test('valid credentials open dashboard and Model API page', async ({
    page
  }) => {
    test.skip(
      !email || !password,
      'Set NEEVCLOUD_EMAIL and NEEVCLOUD_PASSWORD to run this test'
    );

    await openLoginPage(page);
    await signIn(page, email, password);

    await expect(
      page.getByText(/welcome to neevcloud/i).first()
    ).toBeVisible({ timeout: 30_000 });
    await expect(page).not.toHaveURL(/\/login(?:[/?#]|$)/);

    await clickModelApi(page);

    await expect(page).toHaveURL(/model-api/i, { timeout: 30_000 });
    await expect(
      page.getByRole('heading', { name: /model api/i }).first()
    ).toBeVisible();
    await expect(page.getByText(/search models/i).first()).toBeVisible();
  });
});
