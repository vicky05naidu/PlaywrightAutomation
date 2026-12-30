const { test, expect } = require('../../fixtures/salesforceLogin.fixture');



test('UI Login with Otp automated', async ({ page, loginPage }) => {
    await expect(page.getByText('Home', { exact: true }).nth(0)).toBeVisible();


});

