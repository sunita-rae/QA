export class NavPIMPage {
  constructor(page) {
    this.page = page;
    this.sideNavPimPageObject = page.locator('(//li[@class="oxd-main-menu-item-wrapper"])[2]');
    this.employeeNamePO = page.locator("(//input[@placeholder='Type for hints...'])[1]");
    this.searchButtonPO = page.locator("//button[@type='submit']");
    this.searchResultPO = page.locator('(//div[@class="oxd-table-cell oxd-padding-cell"])[3]');
}
}



//tagname[@attributeName='attributeValue']