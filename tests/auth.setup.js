const { test: setup, expect } = require('@playwright/test');
const { salesforceLoginPage } = require('../pageobjects/salesforceLoginPage');

const authFile = 'playwright/.auth/salesforce.json';

setup('Salesforce Authentication', async ({ page }) => {

    const loginPage = new salesforceLoginPage(page);

    await loginPage.navigateToSalesforce();
    await loginPage.loginToSalesforce();
    //await loginPage.navigateToServiceApp();

    // Verify successful login
    await expect(page.getByText('Home', { exact: true }).first()).toBeVisible({timeout: 30000});

    // Save authentication
    await page.context().storageState({ path: authFile });

});