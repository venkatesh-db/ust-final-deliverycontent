import { test, expect } from '@playwright/test';


test('print all todo items', async ({ page }) => {
  // Open local HTML file
  await page.goto('file://C:/Users/Administrator/Delivery/Day10/texts/index.html');

  // Select all <li> inside .todo-list (or use "ul li")
  const items = page.locator("ul li");

  // Option 1: Get all texts at once
  const allTexts = await items.allInnerTexts();
  console.log("All items:", allTexts);

  // Option 2: Print one by one
  const count = await items.count();
  console.log("Total items:", count);

  for (let i = 0; i < count; i++) {
    const text = await items.nth(i).innerText();
    console.log(`Item ${i + 1}: ${text}`);
  }
});






  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);


  /*

import { test, expect } from '@playwright/test';
import path from "path";


test('has title', async ({ page }) => {

  await page.goto('file://C:/Users/Administrator/Delivery/Day10/texts/index.html');

  //const filepath = "file://" + path.resolve(__dirname, "../index.html");
   
  const items=page.locator(".todo-list li")

  const item =page.locator("ul li").allInnerTexts()

   console.log(item)

  const count=await items.count()
  console.log("total items ",count)
   
for(let i=0;i<count;i++){

const text=  items.nth(i).innerText()
console.log('items ${i+1}:',text);

}


  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);

});    this code to usee all my html code what to print  

*/


