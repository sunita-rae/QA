import { expect } from '@playwright/test';
import { LoginPageObject } from '../PageObject/LoginPageObject.js';
import { LoginPageActions } from './LoginPageActions.js';
import { NavPIMPage } from '../PageObject/NavPIMPage.js';

export class NavPIMActions {
  constructor(page) {
    this.loginPage = new LoginPageObject(page);
    this.loginActions = new LoginPageActions(page);
    this.navPIMPageObject = new NavPIMPage(page);
  }

  async navigate() {
    await this.loginActions.navigate();
    await this.loginActions.login('Admin', 'admin123');
  }

  async searchEmployee(employeeName) {
    await this.navPIMPageObject.sideNavPimPageObject.click();
    await this.navPIMPageObject.employeeNamePO.fill(employeeName);
    await this.navPIMPageObject.searchButtonPO.click();
  }

  
}
