import { expect } from '@playwright/test';
import { NavPIMPage } from '../PageObject/NavPIMPage.js';

export class PIMPageAssrtions {
    constructor(page) {
        this.page = page;
        this.navPIMPageObject = new NavPIMPage(page);
    }


    async verifySearchResults(expectedEmplyee) {
        await expect(this.navPIMPageObject.searchResultPO).toContainText(expectedEmplyee);
    }

}
