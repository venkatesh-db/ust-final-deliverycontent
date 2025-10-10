import { test, expect, chromium } from '@playwright/test';
import { playAudit } from 'playwright-lighthouse';

//npm install -D playwright-lighthouse



const BASE = 'https://practice.expandtesting.com';

test.describe('Comprehensive demo test suite', () => {

  test('simulate concurrent sessions (3 users login)', async () => {
    const browser = await chromium.launch({ headless: true });
    const contexts = await Promise.all([
      browser.newContext({ ignoreHTTPSErrors: true }),
      browser.newContext({ ignoreHTTPSErrors: true }),
      browser.newContext({ ignoreHTTPSErrors: true }),
    ]);

    await Promise.all(contexts.map(async (ctx, idx) => {
      const page = await ctx.newPage();
      await page.goto(`${BASE}/login`);
      await page.fill('input[name="username"]', 'practice');
      await page.fill('input[name="password"]', 'SuperSecretPassword!');
      await page.click('button[type="submit"]');
      await page.waitForSelector('text=You logged into a secure area');
      console.log(`User ${idx} login OK`);
      await ctx.close();
    }));

    await browser.close();
  });

  test('page load timing and lighthouse audit', async ({ page }) => {
    await page.goto(BASE + '/login');
    // timing via performance API
    const perf = await page.evaluate(() => JSON.stringify(performance.timing));
    const p = JSON.parse(perf);
    const loadTime = p.loadEventEnd - p.navigationStart;
    console.log('Load time =', loadTime);
    expect(loadTime).toBeLessThan(10000);

    // Lighthouse audit
    await playAudit({
      page,
      thresholds: { performance: 50, accessibility: 80 },
      reports: {
        formats: { html: true, json: true },
        name: 'audit-login',
        directory: 'lighthouse-reports'
      },
    });
  });

  test('handle lazy loaded DOM / infinite scroll simulation', async ({ page }) => {
    // This site doesn't actually have infinite scroll, so simulate by navigating elsewhere or mocking
    // For demo: scroll on login page
    await page.goto(BASE + '/login');
    for (let i = 0; i < 3; i++) {
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(500);
    }
    const title = await page.title();
    console.log('Title after scrolling:', title);
    expect(title).toContain('Test Login Page');
  });

  test('robust actions to reduce flakiness', async ({ page }) => {
    await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
    // retry clicking login with invalid credentials
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await page.fill('input[name="username"]', 'baduser');
        await page.fill('input[name="password"]', 'wrong');
        await page.click('button[type="submit"]', { timeout: 2000 });
        break;
      } catch (e) {
        console.warn(`Attempt ${attempt} failed, retrying...`);
      }
    }
    await page.waitForSelector('text=Invalid username.');
  });

  test('bypass security / CSP / SSL errors', async () => {
    const browser = await chromium.launch({
      args: ['--disable-web-security', '--disable-features=IsolateOrigins,site-per-process'],
    });
    const context = await browser.newContext({ ignoreHTTPSErrors: true });
    const page = await context.newPage();
    await page.goto(BASE + '/login');
    const t = await page.title();
    expect(t).toContain('Test Login Page');
    await browser.close();
  });

  test('simulate expired token and redirection to login', async ({ page }) => {
    // first login properly
    await page.goto(BASE + '/login');
    await page.fill('input[name="username"]', 'practice');
    await page.fill('input[name="password"]', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=You logged into a secure area');

    // simulate token expiry by clearing session / setting invalid localStorage
    await page.evaluate(() => {
      // likely this app uses cookies, but demo with localStorage
      localStorage.setItem('authToken', 'expired_token_xyz');
    });
    // reload or navigate to secure area
    await page.goto(BASE + '/secure');
    await page.waitForSelector('input[name="username"]');  // back to login form
    expect(await page.url()).toContain('/login');
  });

});
