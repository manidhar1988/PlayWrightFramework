import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
//LoginTest
test('Login with valid credentials', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    'standard_user',
    'secret_sauce'
  );

  await expect(page).toHaveURL(/inventory/);

  await expect(
    page.locator('.title')
  ).toHaveText('Products');
});