// @ts-check
import { test } from '@playwright/test';
import { LoginPageActions } from './Actions/LoginPageActions.js';
import { LoginPageAssrtions } from './Assertions/LoginPageAssrtions.js';

test('Test to verify if user is able to login with valid credentials', async ({ page }) => {
  const actions = new LoginPageActions(page);
  const assertions = new LoginPageAssrtions(page);

  await actions.navigate();
  await actions.login('Admin', 'admin123');
  await assertions.verifyLoginSuccess();
});
