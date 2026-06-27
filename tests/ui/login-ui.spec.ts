import { test, expect } from '../../fixtures/test-fixtures';
import userData from '../../test-data/user-data.json';

const { validUsers, invalidUsers } = userData;

test.describe('Login UI - OpenCart Customer Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should display login page with correct sections', async ({ loginPage }) => {
    await expect(loginPage.returningCustomerHeading).toBeVisible();
    await expect(loginPage.newCustomerHeading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    const { email, password } = invalidUsers[0];
    await loginPage.login(email, password);
    await loginPage.assertLoginError('Warning: No match for E-Mail Address and/or Password');
    await loginPage.assertOnLoginPage();
  });

  test('should show warning when email is empty', async ({ loginPage }) => {
    await loginPage.passwordInput.fill(validUsers[0].password);
    await loginPage.loginButton.click();
    await loginPage.assertLoginError('Warning: No match for E-Mail Address and/or Password');
    await loginPage.assertOnLoginPage();
  });

  test('should show warning when password is empty', async ({ loginPage }) => {
    await loginPage.emailInput.fill(validUsers[0].email);
    await loginPage.loginButton.click();
    await loginPage.assertLoginError('Warning: No match for E-Mail Address and/or Password');
    await loginPage.assertOnLoginPage();
  });

  test('password field should mask input', async ({ loginPage }) => {
    await loginPage.passwordInput.fill('somepassword');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('should have a link to register new account', async ({ loginPage }) => {
    await expect(
      loginPage.page.getByRole('link', { name: 'Continue' })
    ).toBeVisible();
  });

  test('should navigate to forgotten password page', async ({ loginPage }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(loginPage.page).toHaveURL(/route=account\/forgotten/);
  });
});
