const { test: base, expect } = require('@playwright/test');
const { salesforceAuth } = require('../api/salesforceAuth');

const test = base.extend({
    salesforceApiAuth: async ({ request }, use) => {
        const salesforceAuthInstance = new salesforceAuth(request);
        const authdata = await salesforceAuthInstance.getAccessToken();

        await use({
            instanceUrl: authdata.instanceUrl,
            accessToken: authdata.accessToken
        });
    }
});

module.exports = { test, expect };


