const { test: base, expect } = require('@playwright/test');
const { salesforceLoginPage } = require('../pageobjects/salesforceLoginPage');


const test = base.extend({
    loginPage: async ({ page }, use) => {
        const loginPage = new salesforceLoginPage(page);
        await loginPage.navigateToSalesforce();
        // await loginPage.loginToSalesforce();
        // login is happening via storage state globally setup
        await loginPage.navigateToServiceApp();
        await use(loginPage);
    }
});

module.exports = { test, expect };