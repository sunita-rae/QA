import { test } from '@playwright/test';
import { NavPIMActions } from './Actions/NavPIMPageActions.js';
import { PIMPageAssrtions } from './Assertions/PIM Assertions.js';

let pimActions;
let pimAsserions;

test.beforeEach(async ({ page }) => {
    pimActions = new NavPIMActions(page);
    pimAsserions = new PIMPageAssrtions(page);
    await pimActions.navigate();
});

// test.afterEach( async ({ page }) => {
//    // Do something after the test.
// });


test.only('Test to verify if user is able to search employee with name', async () => {
    await pimActions.searchEmployee("Amelia");
    await pimAsserions.verifySearchResults("Amelia");
});

test('Test to verify if user is able to see the search and reset button', async () => {
    // test for buttons..
    
});
