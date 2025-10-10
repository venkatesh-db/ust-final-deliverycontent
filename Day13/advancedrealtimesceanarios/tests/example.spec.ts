
import { test, expect } from '@playwright/test';
import path from 'path';

// --- Hooks & Grouping ---
test.describe('DatingApp Demo Suite', () => {
  test.beforeAll(async () => {
    console.log('📌 Test suite started');
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Screenshot on failure
    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({ path: `screenshots/${testInfo.title}.png`, fullPage: true });
    }
  });

  test('Login and like a profile @smoke', async ({ page }) => {
    await page.goto('file://' + path.resolve('datingapp.html'));

    // --- Codegen-style locators ---
    await page.getByLabel('Username:').fill('john_doe');
    await page.getByLabel('Password:').fill('123456');
    await page.getByRole('button', { name: 'Login' }).click();

    // --- Debug mode ---
    // await page.pause(); // Uncomment for step debugging

    // Like profile
    await page.locator('#p1 .like-btn').click();
    await expect(page.locator('#p1')).toContainText('Alice');
  });

  test('Validate matches table @regression', async ({ page }) => {
    await page.goto('file://' + path.resolve('datingapp.html'));

    const bobMatches = await page.locator('#matches tr td:text("Bob") + td').innerText();
    expect(bobMatches).toBe('3');
  });

  test('Shadow DOM premium button @premium', async ({ page }) => {
    await page.goto('file://' + path.resolve('datingapp.html'));

    const premiumBtn = page.locator('#shadow-host').locator('button');
    await expect(premiumBtn).toHaveText('Upgrade to Premium');
    await premiumBtn.click();
  });

  // --- Data Driven Tests ---
  const users = [
    { username: 'alice_user', password: '111111' },
    { username: 'bob_user', password: '222222' }
  ];

  for (const u of users) {
    test(`Login with user: ${u.username} @datadriven`, async ({ page }) => {
      await page.goto('file://' + path.resolve('datingapp.html'));
      await page.getByLabel('Username:').fill(u.username);
      await page.getByLabel('Password:').fill(u.password);
      await page.getByRole('button', { name: 'Login' }).click();
    });
  }
});
