const { expect } = require('@playwright/test');
const { generateOTP } = require('../utils/authenticator');
class salesforceLoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.getByLabel('Username');
        this.password = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Log In' });
        this.verificationCode = page.getByRole('textbox', { name: 'Verification Code' });
        this.verifyButton = page.getByRole('button', { name: 'Verify' });
        this.appLauncher = page.locator('.appLauncher');
        this.searchApps = page.getByRole('combobox', { name: 'Search apps and items...' });
        this.serviceOption = page.getByRole('option', { name: 'Service', exact: true });
        this.appName = page.locator('.appName .slds-truncate');
    }

    async navigateToSalesforce() {
        await this.page.goto(process.env.SF_URL);
    
    }

    async loginToSalesforce() {
        await this.username.fill(process.env.SF_USERNAME);
        await this.loginButton.click();
        await this.password.fill(process.env.SF_PASSWORD);
        await this.loginButton.click();
        const otp = generateOTP();
        console.log('Generated OTP');
        await this.verificationCode.fill(otp);
        await this.verifyButton.click();
    }

    async navigateToServiceApp() {
        await this.appLauncher.click();
        await this.searchApps.fill('Service');
        await this.serviceOption.click();
        await expect(this.appName).toHaveText('Service');
    }
}

module.exports = { salesforceLoginPage };