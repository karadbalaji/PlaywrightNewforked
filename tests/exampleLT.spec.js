const { test, expect } = require('@playwright/test');
const { chromium, playwright } = require('playwright')

const capability = {
	"browserName": "Chrome",
	"browserVersion": "122.0",
	"LT:Options": {
    "user": "karadbalaji00",
    "accessKey": "LT_p6tLIzMYF8m74EKT7nwguakn4aZdszfGVtMQnyOLI9C3lZt",
		"video": true,
		"platform": "Windows 10",
		"tunnel": false,
		"console": true,
    'build': 'Playwright Sample Build',
    'name': 'Playwright Sample Test',
    "network": true,
    "geoLocation": "US",
	}
}

test.only('has title', async () => 
{
  try {
    console.log('Attempting to connect to LambdaTest...');
    const browser = await chromium.connect({
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`,
      timeout: 60000  // Increase timeout to 60 seconds
    });
    console.log('Connected successfully!');
    const page = await browser.newPage()

  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  await browser.close();
  } catch (error) {
    console.error('Connection error:', error.message);
    throw error;
  }
});
