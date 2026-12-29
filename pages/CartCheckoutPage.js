class CartCheckoutPage {
  constructor(page) {
    this.page = page;

    this.cartLink = page.locator('.ico-cart').first();
    this.cartProductName = page.locator('.cart-item-row .product-name').first();
    this.cartQuantityInput = page.locator('.cart-item-row input.qty-input').first();
    this.termsCheckbox = page.locator('#termsofservice');
    this.checkoutButton = page.locator('#checkout');

    this.countryDropdown = page.locator('#BillingNewAddress_CountryId');
    this.cityInput = page.locator('#BillingNewAddress_City');
    this.addressInput = page.locator('#BillingNewAddress_Address1');
    this.zipCodeInput = page.locator('#BillingNewAddress_ZipPostalCode');
    this.phoneInput = page.locator('#BillingNewAddress_PhoneNumber');

    this.billingContinueButton = page.locator('#billing-buttons-container .new-address-next-step-button');
    this.shippingAddressContinueButton = page.locator('#shipping-buttons-container .new-address-next-step-button');
    this.shippingMethodContinueButton = page.locator('#shipping-method-buttons-container .shipping-method-next-step-button');
    this.paymentMethodContinueButton = page.locator('#payment-method-buttons-container .payment-method-next-step-button');
    this.paymentInfoContinueButton = page.locator('#payment-info-buttons-container .payment-info-next-step-button');
    this.confirmOrderButton = page.locator('#confirm-order-buttons-container .confirm-order-next-step-button');

    this.orderSuccessMessage = page.locator('.order-completed .title');
    this.orderDetailsLink = page.locator('.order-completed a');
    this.orderInfoPageTitle = page.locator('.page-title h1');
  }

  async openCart() {
    await this.cartLink.click();
    await this.cartProductName.waitFor({ state: 'visible' });
  }

  async proceedToCheckout() {
    await this.termsCheckbox.check();
    await this.checkoutButton.click();
    await this.billingContinueButton.waitFor({ state: 'visible' });
  }

  async fillBillingAddress(country, city, address, zipCode, phone) {
    await this.countryDropdown.selectOption({ label: country });
    await this.cityInput.fill(city);
    await this.addressInput.fill(address);
    await this.zipCodeInput.fill(zipCode);
    await this.phoneInput.fill(phone);
    await this.billingContinueButton.click();
    await this.shippingAddressContinueButton.waitFor({ state: 'visible' });
  }

  async completeCheckoutSteps() {
    await this.shippingAddressContinueButton.click();
    await this.shippingMethodContinueButton.waitFor({ state: 'visible' });

    await this.shippingMethodContinueButton.click();
    await this.paymentMethodContinueButton.waitFor({ state: 'visible' });

    await this.paymentMethodContinueButton.click();
    await this.paymentInfoContinueButton.waitFor({ state: 'visible' });

    await this.paymentInfoContinueButton.click();
    await this.confirmOrderButton.waitFor({ state: 'visible' });

    await this.confirmOrderButton.click();
    await this.orderSuccessMessage.waitFor({ state: 'visible' });
  }

  async openOrderDetails() {
    await this.orderDetailsLink.click();
    await this.orderInfoPageTitle.waitFor({ state: 'visible' });
  }
}

module.exports = { CartCheckoutPage };
