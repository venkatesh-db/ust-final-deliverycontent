import { test, expect } from '@playwright/test';


test('recoding failure', async ({ page }) => {

  await page.goto('https://www.google.com');


  await page.locator('textarea[name="q"]').fill('playwright testing');
  await page.keyboard.press('Enter')
  await page.waitForTimeout(2000);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Some Wrong Title');
});


