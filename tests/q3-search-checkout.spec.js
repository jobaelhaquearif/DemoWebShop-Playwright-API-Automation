const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartCheckoutPage } = require('../pages/CartCheckoutPage');
const testData = require('../test-data/test-data.json');

test('Q3 - Product Search and End-to-End Checkout', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartCheckoutPage(page);

  const uniqueEmail = `qa_order_${Date.now()}@example.com`;
  await registerPage.openRegisterPage();
  await registerPage.registerNewUser(
    testData.registration.firstName,
    testData.registration.lastName,
    uniqueEmail,
    testData.registration.password
  );

  const searchKeyword = testData.q3SearchTerm;
  const orderQuantity = testData.q3Quantity;
  await productPage.searchProduct(searchKeyword);

  await expect(productPage.firstProductLink).toBeVisible();
  const foundProductName = await productPage.getFirstProductName();
  expect(foundProductName).toContain('Laptop');

  await productPage.openFirstProduct();
  await productPage.addProductToCart(orderQuantity);

  await cartPage.openCart();
  await expect(cartPage.cartProductName).toContainText(foundProductName);
  await expect(cartPage.cartQuantityInput).toHaveValue(String(orderQuantity));
  await cartPage.proceedToCheckout();

  await cartPage.fillBillingAddress(
    testData.billingAddress.country,
    testData.billingAddress.city,
    testData.billingAddress.address,
    testData.billingAddress.zipCode,
    testData.billingAddress.phone
  );
  await cartPage.completeCheckoutSteps();

  await expect(cartPage.orderSuccessMessage).toContainText(
    'Your order has been successfully processed!'
  );
  await cartPage.openOrderDetails();
  await expect(cartPage.orderInfoPageTitle).toContainText('Order information');
});
