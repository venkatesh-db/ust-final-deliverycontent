
import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('Dynamic Locator Examples', () => {

  test.beforeEach(async ({ page }) => {

       const htmlPath = `file://${path.resolve('C:/Users/Administrator/Delivery/Day17/realtimedynamiclocator/index.html')}`;
        await page.goto(htmlPath);
 
          await page.pause(); // inspector for manual debugging
  });

  // ===== BASIC =====
  test('basic dynamic text locator', async ({ page }) => {

    
    // const buttonText = 'Click';

    // await page.locator(`text=${buttonText}`).click(); 

     await page.locator(`text=Click`).click();

     const btn= page.locator('button:has-text("Click Me")')
    
     await btn.click();

     await page.waitForTimeout(2000);

    //await page.locator('Click Me').click();

  });

  // ===== INTERMEDIATE =====
  test('locator with dynamic attribute', async ({ page }) => {
    
    const userId = '105';
    await page.locator(`#user_${userId}`).click();
     await page.locator(`#user_101`).click();

    //await page.locator(`user_101`).click();



  });

test('locator with partial text', async ({ page }) => {

  // Pick the first element that contains 'User'

  await page.locator('div:has-text("User")').first().click();

  await page.locator('div:has-text("User")').first().click();

});

  test('loop through dynamic list', async ({ page }) => {
    

/*
    const items = page.locator('.todo');
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const text = await items.nth(i).textContent();
      if (text?.includes('Learn Playwright')) {
        await items.nth(i).click();
        break;
      }
    }

*/

    const items=page.locator('.todo')
    const count=await  items.count()
    console.log(count)

    for (let i=0;i<count ;i++)
    {
        const text=  await items.nth(i).textContent();
        if (text?.includes('Write code')){
            await items.nth(i).click();
            break
        }

    }




  });

  // ===== ADVANCED =====
  test('dynamic xpath locator', async ({ page }) => {

    const userId = '101';

    await page.locator(`xpath=//div[contains(@id,'${userId}')]`).click();

    await page.locator(`xpath=//div[contains(@id,102)]`).click();


  });

  test('dynamic data-testid locator', async ({ page }) => {

    const testId = 'submit-btn';
    await page.locator(`[data-testid="${testId}"]`).click();

  });

  test('dynamic input with regex', async ({ page }) => {

 
     await page.locator('input[id^="name"]').fill('Hero');
    await page.locator('input[id^="name"]').fill('John Doe');
    await page.locator('input[id^="email"]').fill('john@example.com');


  });

});
