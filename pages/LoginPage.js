class LoginPage {
  constructor(page) {
    this.page = page;

    // Locator definitions
    this.loginLink = page.locator('.ico-login');
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.loginButton = page.locator('.login-button');
    this.errorMessage = page.locator('.validation-summary-errors');
    this.logoutLink = page.locator('.ico-logout');
  }

  async openLoginPage() {
    await this.page.goto('/');
    await this.loginLink.click();
  }

  async loginUser(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
