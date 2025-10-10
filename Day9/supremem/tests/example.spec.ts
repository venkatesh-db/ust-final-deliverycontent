import { test, expect } from "@playwright/test";

test("Playwright Locator Examples", async ({ page }) => {


  // Open SauceDemo

  test.setTimeout(6000);

  
  await page.goto("https://www.saucedemo.com/");


 // await page.pause();

  // ======== getByPlaceholder ========

  /*
  const   errors= page.getByPlaceholder("username1")

   try 
   {
       await errors.fill("standard_user");
   }catch(e){

       console.log("elemnt nort found")
   }

   */


    
   const  loc= page.getByPlaceholder('Username')
      
  

  const usernameInput = page.getByPlaceholder("Username");

  await usernameInput.fill("standard_user");

  const passwordInput = page.getByPlaceholder("Password");
  await passwordInput.fill("secret_sauce");

  // ======== getByRole ========
  const loginBtn = page.getByRole("button", { name: "Login" });
  await loginBtn.click();



  // ======== getByText ========

   const  rets=page.getByText("Products")

  await expect(rets).toBeVisible();

  // ======== locator(), page.locator() ========


   const items =page.locator(".inventory_item")
    await items.first().waitFor();


const totalitems= await items.count();
console.log(totalitems)


  for (let i=0 ;i<Math.min(6,totalitems);i++){

        const item =  items.nth(i)
       const name = await item.locator('.inventory_item_name').textContent();
        console.log(name)
  }


  // ======== CSS Selector ========
  const cartIcon = page.locator(".shopping_cart_link");
  await cartIcon.click();

  // Assertion
  await expect(page.locator(".cart_list")).toBeVisible();

});
