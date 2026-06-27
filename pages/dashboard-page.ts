import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly dashboardHeading: Locator;
  readonly cartButton: Locator;
  readonly searchInput: Locator;
  readonly navMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.cartButton = page.locator('#cart > button');
    this.searchInput = page.getByPlaceholder('Search');
    this.navMenu = page.locator('#menu');
  }

  async assertOnDashboard() {
    await expect(this.page).not.toHaveURL(/auth\/login/);
    await expect(this.dashboardHeading).toBeVisible({ timeout: 10000 });
  }

  async getCartItemCount(): Promise<number> {
    const text = await this.cartButton.textContent() ?? '';
    const match = text.match(/(\d+)\s+item/);
    return match ? parseInt(match[1], 10) : 0;
  }

  async openCartDropdown() {
    await this.cartButton.click();
    await expect(this.page.locator('#cart > ul')).toBeVisible({ timeout: 5000 });
  }

  async navigateToCart() {
    await this.page.goto('/index.php?route=checkout/cart&language=en-gb');
  }
}
