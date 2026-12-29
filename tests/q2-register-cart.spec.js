const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartCheckoutPage } = require('../pages/CartCheckoutPage');
const testData = require('../test-data/test-data.json');

test('Q2 - Register and Add Product to Cart', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartCheckoutPage(page);

  const uniqueEmail = `qa_user_${Date.now()}@example.com`;
  const password = testData.registration.password;

  await registerPage.openRegisterPage();
  await registerPage.registerNewUser(
    testData.registration.firstName,
    testData.registration.lastName,
    uniqueEmail,
    password
  );

  await expect(registerPage.successMessage).toContainText('Your registration completed');
  await expect(registerPage.logoutLink).toBeVisible();

  await productPage.goToBooksCategory();
  const selectedProductName = await productPage.getFirstProductName();
  await productPage.openFirstProduct();
  await productPage.addProductToCart(1);

  await cartPage.openCart();
  await expect(cartPage.cartProductName).toContainText(selectedProductName);
  await expect(cartPage.cartQuantityInput).toHaveValue('1');
});
