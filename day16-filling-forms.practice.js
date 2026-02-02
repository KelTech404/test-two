//Day 16- Filling Forms using XPath Selectors
//Example template for writing XPath selectors in test cases - //tags[@attribute='value']
//Test Case: Add items to cart-> Checkout->Fill out a purchase and payment online form using XPath selectors and verify submission
import { Http2ServerRequest } from "node:http2";
import {test,expect} from playwright/test;
const loginCredentials = require('../test-data/loginCredentials.json');
import { urls } from '../test-data.js';
import { creds } from '../test-data.js';   

test('Filling Mini-Shop page using XPath Selectors', async ({page})=>{;
//Fill Mini-Shop Checkout Forms using XPath Selectors');
//Go to the mini-shop website
    console.log('Step 1. Maximize page and go to Mini Shop home page');
    await page.setToViewportSize({width:1920, height:1080});
    const url = "https://mini-shop.testamplify.com/";
    await page.goto(url);
    await expect(page).toHaveURL(/mini-shop.testamplify.com/);
   
    //Step 2. Click on the Product Link in the nav bar
    console.log('Step 2. Click on the Products link in the nav bar');
    const productsLink = page.locator("//a[@href='/products']").first();
    await productsLink.click();
    await expect(page).toHaveURL(/products/);

        //Step3. Add First Product to Cart  
        console.log('Step3. Add First Product to Cart');
        const firstProductAddToCartButton = page.locator("(//button[normalize-space()='Add to Cart'])").first();
        await firstProductAddToCartButton.click();
        console.log('First Product added to Cart');

        //Step 4. Open Cart (top right cart icon
        console.log('Step 4. Open Cart (top right cart icon)');
        const cartIcon = page.locator("//a[contains(@href, '/cart')]");
        await cartIcon.click();
        await expect(page).toHaveURL(/cart/);

        //Step 5. Continue to Checkout from Logged out Cart Page
        console.log('Step 5. Continue to Checkout');
        const checkOutButton = page.locator("//button[normalize-space()='Continue to Checkout']");
        await checkOutButton.click();
        await expect(page).toHaveURL(/checkout/);
        console.log('Checkout page loaded for logged out user');

        //Step 6: Continue to Login
        // login button
  const loginBtn = page.locator("//button[normalize-space()='Login' or @type='submit']");
  await loginBtn.click();

  // after login we should be sent back to cart / checkout
  console.log('STEP 6: After login, click Continue to checkout again');
  // wait to land somewhere
  await page.waitForLoadState('networkidle');

  // sometimes it returns to cart, so click the button again
  const checkoutBtnAgain = page.locator("//button[normalize-space()='Continue to checkout' or normalize-space()='Checkout']");
  await checkoutBtnAgain.click();

  // 6.5 Assert we are on Checkout page
  await expect(page).toHaveURL(/checkout/);
  const billingHeading = page.locator("//h1[normalize-space()='Billing Details']");
  await expect(billingHeading).toBeVisible();

  // 7. Fill Billing Details (ALL XPath)
  console.log('STEP 7: Fill Billing Details form');

  // First name
  await page.locator("//label[contains(.,'First name')]/following-sibling::input").fill('Testa');

  // Last name
  await page.locator("//label[contains(.,'Last name')]/following-sibling::input").fill('Rossa');

  // Country/Region (dropdown)
  // click select
//   const countrySelect = page.locator("//label[contains(.,'Country') or contains(.,'Region')]/following-sibling::div//select | //select[contains(@name,'country')]");
//   await countrySelect.selectOption({ label: 'United States (US)' });

  // Street Address
  await page.locator("//input[@placeholder='House number and street name']").fill('201 Test Lane');

  // Town / City
  await page.locator("//input[@name='town']").fill('Atlanta');

  // State
  const stateField = page.locator("//input[@placeholder='Choose state']");
  await stateField.click();
  await page.waitForTimeout(500); // give the dropdown time to render
  await page.locator("//div[text()='Georgia']").click();


  // Zip Code
  await page.locator("//input[@name='zip']").fill('30033');

  // Phone
  await page.locator("//input[@name='phone']").fill('3125026998');

  // Email address
  await page.locator("//input[@name='email']").fill('testuser411@yopmail.com');

  // 8. Payment Information (right side)
  console.log('STEP 8: Fill payment information');

  // Card Number
  await page.locator("//input[@name='cardNo']").fill('4242 4242 4242 4242');

  // Expiry date
  await page.locator("//label[contains(.,'Expiry') or contains(.,'MM/YY')]/following-sibling::input").fill('10/26');

  // CCV
  await page.locator("//input[@name='ccv']").fill('200');

  // Card Name
  await page.locator("//input[@name='cardName']").fill('Testa Rossa');

  // 9. Click Continue to payment
  console.log('STEP 9: Submit checkout');
  const continueBtn = page.locator("//button[contains(.,'Continue to payment')]");
  await continueBtn.click();

  // 10. Verify success page
  console.log('STEP 10: Verify order success page');
  await expect(page).toHaveURL("https://mini-shop.testamplify.com/checkout/success");
  const successText = page.locator("//p[contains(.,'YOUR ORDER IS SUCCESSFUL') or contains(.,'order is successful')]");
  await expect(successText).toBeVisible();

  console.log('✅ Day 16 form flow completed successfully (XPath only).');
});