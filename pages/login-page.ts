import { type Page, type Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly alertSuccess: Locator;
  readonly alertDanger: Locator;
  readonly newCustomerHeading: Locator;
  readonly returningCustomerHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByPlaceholder('E-Mail Address');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.locator('#form-login button[type="submit"]');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgotten Password' });
    this.alertSuccess = page.locator('.alert-success');
    this.alertDanger = page.locator('.alert-danger');
    this.newCustomerHeading = page.getByRole('heading', { name: 'New Customer' });
    this.returningCustomerHeading = page.getByRole('heading', { name: 'Returning Customer' });
  }

  async goto() {
    await this.page.goto('/index.php?route=account/login&language=en-gb');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertOnLoginPage() {
    await expect(this.page).toHaveURL(/route=account\/login/);
    await expect(this.loginButton).toBeVisible();
  }

  async assertLoginError(message: string) {
    await expect(this.alertDanger).toBeVisible({ timeout: 5000 });
    await expect(this.alertDanger).toContainText(message);
  }
}
