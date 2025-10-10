

//import { Page, expect } from '@playwright/test';

class LoginPage
{

 private page:String

 private username:String
 private passwordfiled:String
 
 
 constructor( pg:String){

    console.log("cosntructor")

this.username = "#username"
this.passwordfiled = "#password"
this.page = pg

 } 

async enterusername(username:String)
 {
    console.log("enter username")
    // this.page.fill('input#searchInput','ust global');
 }

}
 


function screenshotstestcase(){
 
    const loginpage = new LoginPage('https://www.wikipedia.org/');
    loginpage.enterusername('input#searchInput')

}

screenshotstestcase()


/*

lstest('Day19 scensshots',async ({page})=>{

  await page.goto('https://www.wikipedia.org/')

  await page.screenshot({path:'venkatesh.png',fullPage:true});
  
  console.log("scensshot saved wikipedia");

  console.log('📸 Screenshot saved: wikipedia_home.png');

  await page.fill('input#searchInput','ust global');

  await page.press('input#searchInput','Enter');


  await page.waitForTimeout(2000);
  
  await page.screenshot({path:'loev to ust.png',fullPage: true});

  console.log('📸 Screenshot saved: ust.png');


})

*/