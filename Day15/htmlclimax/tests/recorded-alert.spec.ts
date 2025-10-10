
import { test, expect } from '@playwright/test';

test('recorded JS alerts demo', async ({ page }) => {
  // Go to the page
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Click "JS Alert"
  page.once('dialog', dialog => dialog.accept());
  await page.click('text=Click for JS Alert');
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

  // Click "JS Confirm" and dismiss
  page.once('dialog', dialog => dialog.dismiss());
  await page.click('text=Click for JS Confirm');
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

  // Click "JS Prompt" and type text
  page.once('dialog', dialog => dialog.accept('Playwright Rocks!'));
  await page.click('text=Click for JS Prompt');
  await expect(page.locator('#result')).toHaveText('You entered: Playwright Rocks!');
});
