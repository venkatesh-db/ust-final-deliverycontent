
import { test, expect } from '@playwright/test';
  import path from 'path';

test('Daily Times demo automation', async ({ page, context }) => {
  // Load the demo site
  
  //await page.goto('http://localhost:8080/newspaper.html');

  await page.goto('file://C:/Users/Administrator/Delivery/Day13/realtimescanrio/newspaper.html');

  // --- Locators ---
  await expect(page.getByText('Breaking News')).toBeVisible();
  await page.getByLabel('Username:').fill('john_doe');
  await page.getByLabel('Password:').fill('secret123');
  await page.getByRole('button', { name: 'Login' }).click();

  // --- Checkboxes, dropdowns ---
  await page.locator('#remember').check();
  await page.locator('#category').selectOption('Technology');

  // --- Capture text ---
  const headingText = await page.locator('h1').innerText();
  console.log("Heading:", headingText);

  // --- Web Table validation ---
  const techArticles = await page.locator('#newsTable tr td:text("Technology") + td').innerText();
  expect(techArticles).toBe('15');

  // --- Multi-tabs ---
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('#extLink').click()
  ]);
  await newPage.waitForLoadState();
  console.log("New tab title:", await newPage.title());
  await newPage.close();

  // --- iFrame ---
  const frame = page.frameLocator('#adFrame');
  await expect(frame.getByText('Buy 1 Get 1 Free!')).toBeVisible();

  // --- Shadow DOM ---
  const shadowButton = page.locator('#shadow-host').locator('button');
  await shadowButton.click();

  // --- File Upload ---


const filePath = path.resolve(__dirname, 'data/sample.txt');
await page.setInputFiles('#fileUpload', filePath);

  // --- Keyboard Actions ---
  await page.keyboard.press('PageDown');
  await page.keyboard.type('End of Page');
});
