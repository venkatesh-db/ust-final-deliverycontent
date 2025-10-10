
import { test, expect } from '@playwright/test';



/*

npx playwright test → run tests

npx playwright test --debug → debug / pause / breakpoints

npx playwright codegen <url> → record tests

npx playwright codegen https://the-internet.herokuapp.com/javascript_alerts


npx playwright test tests/recorded-alert.spec.ts


*/


test.describe('Live Demo Project', () => {

  test('Record + Modify Locators + Debug', async ({ page }) => {
    // Open a page
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Highlight element for demo
    const alertBtn = page.locator('text=Click for JS Alert');
    await alertBtn.highlight();

    // Pause for debugging / interactive inspection
    await page.pause(); // Playwright Inspector opens here

    // Click and assert
    await alertBtn.click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

});
