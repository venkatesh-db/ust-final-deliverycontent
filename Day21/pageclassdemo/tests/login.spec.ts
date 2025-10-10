
/**
 * Playwright Test with Page Objects
 * - Page classes encapsulate locators & actions
 * - Tests stay clean & expressive
 * - Fully interactive against real website
 *
 * Run: npx playwright test
 * 
 * npx playwright test --ui

npx playwright test tests/login.spec.ts


 */

import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UstSmiles } from '../pages/UstSmiles'


test.describe('Login Tests (Page Object Model)', () => {
  test('🟢 Successful login', async ({ page }) => {


    // One class entire page 

      // one line object creation 
     const loginPage = new UstSmiles(page);

    const dashboard = new DashboardPage(page);

    // method call 
    await loginPage.goto();

    // 3 line of code 1 line code 
    await loginPage.login('student', 'Password123');

    await dashboard.assertLoggedIn();
  });

/*
 test.describe('Login test',()=>{

   test('sucess logins',async ({page})=>{


     // One line code 
     await page.goto('https://practicetestautomation.com/practice-test-login/', {
      waitUntil: 'networkidle'
    });

    // 3 line code
     await page.fill(usernameInput, username);
    await page.fill(passwordInput, password);
    await page.click(submitButton);
      
    // 5 line code 
await expect(this.page.locator(this.errorMessage)).toHaveText(expected);

   } )


 })

*/

  test('🔴 Invalid username shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('wrongUser', 'Password123');
    await loginPage.assertErrorMessage('Your username is invalid!');
  });

  test('🔴 Invalid password shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('student', 'WrongPass');
    await loginPage.assertErrorMessage('Your password is invalid!');
  });
});
