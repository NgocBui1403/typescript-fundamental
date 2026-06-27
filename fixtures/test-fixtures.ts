import { test as base, type Page, type APIRequestContext } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { DashboardPage } from '../pages/dashboard-page';
import { ApiClient } from '../utils/api-client';
import userData from '../test-data/user-data.json';

// Define the shape of custom fixtures
type CustomFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  apiClient: ApiClient;
  authenticatedPage: Page;
};

// Extend base test with custom fixtures
export const test = base.extend<CustomFixtures>({
  // Page Object fixtures — created fresh per test
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  // API client fixture
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  // Pre-authenticated page fixture — logs in before test starts
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const customer = userData.validUsers[0];

    await loginPage.goto();
    await loginPage.login(customer.email, customer.password);

    // Wait until redirected off login page
    await page.waitForURL((url) => !url.search.includes('route=account/login'), {
      timeout: 10000,
    });

    await use(page);
  },
});

export { expect } from '@playwright/test';
