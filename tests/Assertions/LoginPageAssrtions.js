import { expect } from '@playwright/test';
import { LoginPageObject } from '../PageObject/LoginPageObject.js';

export class LoginPageAssrtions {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPageObject(page);
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL(/dashboard\/index/);
  }

  async verifyLoginFailure() {
    await expect(this.loginPage.errorMessage).toBeVisible();
  }
}
