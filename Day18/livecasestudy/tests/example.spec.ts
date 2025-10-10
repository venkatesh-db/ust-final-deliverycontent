import { test, expect } from '@playwright/test';
import fs from 'fs';

test.describe('Flipkart eceomerce ',()=>{


  test(' search product ,add to cart', async ({ page, context }) =>{


     await page.goto('https://www.flipkart.com/',{waitUntil:'domcontentloaded'});

    const searchbox= page.locator('input[name="q"]')
     await expect(searchbox).toBeVisible({timeout:10000});

    await  searchbox.fill('Iphone 15');
    await searchbox.press('Enter')

    let firstproduct=page.locator('a:has-text("iphone 15")').first();


    if ( await firstproduct.count() === 0)
    {
       firstproduct=  page.locator('div._2kHNtA a').first();
    } 

       //open product page 

      const [productpage]=  await Promise.all([context.waitForEvent('page').catch(()=>null),
          firstproduct.click({button:'middle'}).catch(()=>firstproduct.click())
        ])

     const prodpage=productpage??page;
     await prodpage.waitForLoadState('domcontentloaded')


     const addtocartbtn =prodpage.locator( 'button:has-text("Buy Now"),button:has-text("GO TO CART") ').first();

     if ( await addtocartbtn.count() ===0 )
     {
              await prodpage.screenshot({path:'debug_no_add_tocart.png',fullPage:true})
     }
    
    // throw new Error("No add to cart ")


  } )





})