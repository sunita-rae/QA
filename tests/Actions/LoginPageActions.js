import { LoginPageObject } from '../PageObject/LoginPageObject.js';

export class LoginPageActions {
  constructor(page) {
    this.loginPage = new LoginPageObject(page);
  }

  async navigate() {
    await this.loginPage.page.goto('/web/index.php/auth/login');
  }

  async login(username, password) {
    await this.loginPage.usernameInput.fill(username);
    await this.loginPage.passwordInput.fill(password);
    await this.loginPage.loginButton.click();
  }
}
