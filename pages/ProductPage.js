class ProductPage {
  constructor(page) {
    this.page = page;

    this.booksCategoryLink = page.locator('.top-menu a[href="/books"]').first();
    this.searchInput = page.locator('#small-searchterms');
    this.searchButton = page.locator('.search-box-button');
    this.firstProductLink = page.locator('.product-item .product-title a').first();
    this.productTitle = page.locator('.product-name h1');
    this.quantityInput = page.locator('.qty-input');
    this.addToCartButton = page.locator('.add-to-cart-button');
    this.successNotification = page.locator('#bar-notification.success');
    this.cartQuantityText = page.locator('.cart-qty');
  }

  async goToBooksCategory() {
    await this.booksCategoryLink.click();
    await this.firstProductLink.waitFor({ state: 'visible' });
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.firstProductLink.waitFor({ state: 'visible' });
  }

  async getFirstProductName() {
    return (await this.firstProductLink.innerText()).trim();
  }

  async openFirstProduct() {
    await this.firstProductLink.click();
    await this.productTitle.waitFor({ state: 'visible' });
  }

  async addProductToCart(quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Product quantity must be a positive integer.');
    }

    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
    await this.successNotification.waitFor({ state: 'visible' });
    await this.cartQuantityText.filter({ hasText: `(${quantity})` }).waitFor({ state: 'visible' });
  }
}

module.exports = { ProductPage };
