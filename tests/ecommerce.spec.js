const { test, expect } = require('@playwright/test');

test.describe('E-commerce Flow', () => {
  test('should login and purchase iPhone X', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Login with credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('learning');
    
    // Click the sign in button
    await page.locator('#signInBtn').click();
    
    // Wait for navigation to shop page and verify URL
    await page.waitForURL('**/angularpractice/shop');
    
    // Find iPhone X card and click its Add button
    const cards = page.locator('.card');
    const iphoneCard = cards.filter({ hasText: 'iphone X' });
    await iphoneCard.locator('button').click();
    
    // Click on Checkout button (cart)
    await page.locator('a.nav-link.btn.btn-primary').click();
    
    // Verify iPhone X is in the cart
    const productTitle = await page.locator('h4.media-heading').textContent();
    await expect(productTitle).toContain('iphone X');
    
    // Verify the cart has items
    const price = await page.locator('td.text-right h3 strong').textContent();
    console.log('Total price:', price);
    
    // Proceed to checkout
    await page.locator('button.btn.btn-success').click();
    
    // Wait for checkout page to load and the country input to be visible
    await page.waitForURL('**/angularpractice/shop', { timeout: 10000 });
    await page.waitForSelector('#country', { timeout: 10000 });
    
    // Fill in the checkout form
    await page.locator('#country').fill('ind');
    // Wait for and click the dropdown suggestion for India
    await page.waitForSelector('.suggestions ul li a', { timeout: 10000 });
    await page.locator('.suggestions ul li a').first().click();
    
    // Check the terms and conditions
    await page.locator('label[for="checkbox2"]').click();
    
    // Submit the purchase
    await page.locator('input[type="submit"]').click();
    
    // Verify successful checkout - wait for success message with longer timeout
    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 10000 });
    const successText = await page.locator('.alert-success').textContent();
    console.log('Success message:', successText);
    await expect(successText).toContain('Success');
  });
});