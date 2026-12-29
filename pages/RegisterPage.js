class RegisterPage {
  constructor(page) {
    this.page = page;

    // Registration form locators
    this.registerLink = page.locator('.ico-register');
    this.genderMale = page.locator('#gender-male');
    this.firstNameInput = page.locator('#FirstName');
    this.lastNameInput = page.locator('#LastName');
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.confirmPasswordInput = page.locator('#ConfirmPassword');
    this.registerButton = page.locator('#register-button');

    // Registration result locators
    this.successMessage = page.locator('.result');
    this.logoutLink = page.locator('.ico-logout');
  }

  async openRegisterPage() {
    await this.page.goto('/');
    await this.registerLink.click();
  }

  async registerNewUser(firstName, lastName, email, password) {
    await this.genderMale.check();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
