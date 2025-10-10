import { test, expect } from '@playwright/test';


let shareddata:String

test.beforeAll( async () =>{




  console.log(" Racing flag starts ")
  shareddata = "smiling"

})

test.beforeEach(async ({context})=>{

await context.tracing.start({
  screenshots: true,
  snapshots: true ,
  sources: true,
})

  console.log("racing trcaks open with partyicpabts")
})


test.afterEach(async ({context})=>{

  await context.tracing.stop({

    path: `tracesust.zip`,
  })

  console.log("tracks finsihed")
})


test('@ust has title', async ({ page }) => {


  console.log('has title')

  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});


test('get started link', async ({ page }) => {

    console.log('get started link')

  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
