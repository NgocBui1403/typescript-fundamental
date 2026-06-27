import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opencart.ngoc.ez4.dev/';

// Selectors based on actual DOM structure
const CART_BUTTON = 'button[id="cart-total"], button:has-text("item(s)")';

test.describe('Add to Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    // Wait for products to load
    await page.waitForSelector('.product-layout');
  });

  test('should add MacBook to cart from homepage', async ({ page }) => {
    // Cart should show 0 items initially
    const cartBtn = page.locator('#cart > button');
    await expect(cartBtn).toContainText('0 item(s)');

    // Click "Add to Cart" for MacBook (first product card)
    await page
      .locator('.product-layout:has(a[href*="product_id=43"])')
      .getByRole('button', { name: 'Add to Cart' })
      .click();

    // Success alert should appear with product name
    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 8000 });
    await expect(page.locator('.alert-success')).toContainText('MacBook');

    // Cart counter should update to 1 item
    await expect(cartBtn).toContainText('1 item(s)', { timeout: 8000 });
  });

  test('should add product to cart from product detail page', async ({ page }) => {
    // Navigate directly to MacBook product page
    await page.goto(`${BASE_URL}index.php?route=product/product&language=en-gb&product_id=43`);

    // Verify on product page
    await expect(page.getByRole('heading', { name: 'MacBook', level: 1 })).toBeVisible();

    // Add to cart
    await page.getByRole('button', { name: 'Add to Cart' }).click();

    // Success alert should appear
    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 8000 });
    await expect(page.locator('.alert-success')).toContainText('MacBook');

    // Cart counter should update to 1 item
    await expect(page.locator('#cart > button')).toContainText('1 item(s)', { timeout: 8000 });
  });

  test('should show correct product in cart dropdown after adding', async ({ page }) => {
    // Add iPhone to cart
    await page
      .locator('.product-layout:has(a[href*="product_id=40"])')
      .getByRole('button', { name: 'Add to Cart' })
      .click();

    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 8000 });

    // Open cart dropdown
    await page.locator('#cart > button').click();

    // Cart dropdown should show iPhone and price
    const cartDropdown = page.locator('#cart > ul');
    await expect(cartDropdown).toBeVisible({ timeout: 5000 });
    await expect(cartDropdown).toContainText('iPhone');
    await expect(cartDropdown).toContainText('$123.20');
  });

  test('should increase item count when adding same product twice', async ({ page }) => {
    const macbookCard = page.locator('.product-layout:has(a[href*="product_id=43"])');
    const addBtn = macbookCard.getByRole('button', { name: 'Add to Cart' });
    const cartBtn = page.locator('#cart > button');

    // Add MacBook first time
    await addBtn.click();
    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 8000 });
    await expect(cartBtn).toContainText('1 item(s)', { timeout: 8000 });

    // Close alert
    await page.locator('.alert-success button[data-bs-dismiss="alert"], .alert-success .btn-close').click();

    // Add MacBook second time
    await addBtn.click();
    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 8000 });

    // Cart should show 2 items
    await expect(cartBtn).toContainText('2 item(s)', { timeout: 8000 });
  });

  test('should navigate to cart page via alert link', async ({ page }) => {
    // Add MacBook to cart
    await page
      .locator('.product-layout:has(a[href*="product_id=43"])')
      .getByRole('button', { name: 'Add to Cart' })
      .click();

    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 8000 });

    // Click "shopping cart" link inside the success alert
    await page.locator('.alert-success a[href*="checkout/cart"]').click();

    // Should land on cart page with MacBook listed
    await expect(page).toHaveURL(/route=checkout\/cart/);
    await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
    await expect(page.locator('table')).toContainText('MacBook');
  });
});
