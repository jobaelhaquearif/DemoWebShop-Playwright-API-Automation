const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const testData = require('../test-data/test-data.json');

test('Q1 - Invalid Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();
  await loginPage.loginUser(
    testData.invalidLogin.email,
    testData.invalidLogin.password
  );

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Login was unsuccessful');
  await expect(loginPage.loginLink).toBeVisible();
});
