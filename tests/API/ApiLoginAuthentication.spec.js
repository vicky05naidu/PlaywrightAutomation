const {test,expect } = require('../../fixtures/salesforceApiAuth.fixture'); 

test('Verify Salesforce API Login Authentication', async ({ salesforceApiAuth, request }) => {
    const { instanceUrl, accessToken } = salesforceApiAuth;

    const response = await request.get(`${instanceUrl}/services/data/v57.0/`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    await expect(response).toBeOK();
    const responseBody = await response.json();
    console.log('Salesforce API Authentication successful. Response:', responseBody);
});
