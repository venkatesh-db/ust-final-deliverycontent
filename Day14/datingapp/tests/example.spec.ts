

import {test,expect} from '@playwright/test';


test.describe('DatingApp demo suite',()=>{



  test.beforeAll(async ()=>{
  
    console.log('test suite started')
  
  });


  test.afterEach(async ({page},testinfo)=>{

    console.log("taking screen shot")
    
  });


test('Login and like a profile ',async ({page})=>{


   console.log("Login and like a profile test case")


  await page.goto('file://C:/Users/Administrator/Delivery/Day14/datingapp/datingapp.html');

  const loct=page.getByLabel('Username')
  await loct.fill('smiles')

  await page.getByLabel('Username:').fill('smiles');
  await page.getByLabel('Password:').fill('123456');
  await page.getByRole('button',{name:'Login'}).click();

 
  await page.locator("#p1 .like-btn").click();
  await expect(page.locator('#p1')).toContainText('Alice')


});


test('validates match table ',async ({page})=>{


     console.log("validates match table")

  await page.goto('file://C:/Users/Administrator/Delivery/Day14/datingapp/datingapp.html');
  
  
  const macthes= await page.locator('#matches tr td:text("Bob") + td').innerText();
  await expect(macthes).toBe('3');

})



test('dom specific tets case  ',async ({page})=>{



     console.log("dom  specific ")

  await page.goto('file://C:/Users/Administrator/Delivery/Day14/datingapp/datingapp.html');
  
  
  const macthes= await page.locator('#shadow-host').locator('button');
  await expect(macthes).toHaveText('Upgrade to Premium');
  await macthes.click();

})



})



