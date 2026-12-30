const { test, expect } = require('../../fixtures/salesforceUiApiCombined.fixture');


test('CustomerOnboard', async ({ page, loginPage, salesforceApiAuth, request }) => {
    test.setTimeout(120000);
    const { instanceUrl, accessToken } = salesforceApiAuth;
    const accountData = {
        Name: 'TechNova Solutions',
        Industry: 'Technology'
    };


    // Create Account via API
    const accountResponse = await request.post(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Account`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        data: accountData
    });

    const accountResponseBody = await accountResponse.json();
    expect(accountResponse.status()).toBe(201);
    expect(accountResponseBody.success).toBeTruthy();
    const accountID = accountResponseBody.id;
    console.log('Account created successfully!', accountID);



    const contactData = {
        FirstName: 'John',
        LastName: 'David',
        Salutation: 'Mr.',
        AccountId: accountID
    };
    // Create Contact via API
    const contactResponse = await request.post(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Contact`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        data: contactData
    });

    const contactResponseBody = await contactResponse.json();
    expect(contactResponse.status()).toBe(201);
    expect(contactResponseBody.success).toBeTruthy();
    const contactID = contactResponseBody.id;
    console.log('Contact created successfully', contactID);

    // Case Creation via UI

    await page.getByRole('link', { name: 'Cases' }).click();
    await page.getByRole('button', { name: 'New' }).click();
    await page.getByRole('combobox', { name: 'Case Origin' }).click();
    await page.getByRole('option', { name: 'Phone', exact: true }).click();
    await page.getByRole('combobox', { name: 'Status' }).click();
    await page.getByRole('option', { name: 'Working', exact: true }).click();
    await page.getByRole('combobox', { name: 'Priority' }).click();
    await page.getByRole('option', { name: 'Medium', exact: true }).click();
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page).toHaveURL(/\/Case\/.+\/view/);
    const caseNumber = await page.locator('.slds-form-element').filter({ has: page.locator('.test-id__field-label', { hasText: 'Case Number' }) }).locator('.test-id__field-value').first().textContent();
    console.log('Case Number:', caseNumber);

    const caseStatus = await page.locator('.slds-form-element').filter({ has: page.locator('.test-id__field-label', { hasText: 'Status' }) }).locator('.test-id__field-value').first().textContent();
    console.log('Case Status:', caseStatus);

    const casePriority = await page.locator('.slds-form-element').filter({ has: page.locator('.test-id__field-label', { hasText: 'Priority' }) }).locator('.test-id__field-value').first().textContent();
    console.log('Case Priority:', casePriority);

    const caseOrigin = await page.locator('.slds-form-element').filter({ has: page.locator('.test-id__field-label', { hasText: 'Case Origin' }) }).locator('.test-id__field-value').first().textContent();
    console.log('Case Origin:', caseOrigin);

    expect(caseStatus).toBe('Working');
    expect(casePriority).toBe('Medium');
    expect(caseOrigin).toBe('Phone');

    const query = `SELECT Id, CaseNumber, Status, Priority, Origin FROM Case WHERE CaseNumber = '${caseNumber}'`;

    const caseQueryResponse = await request.get(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/query`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        params: {
            q: query
        }
    });

    const caseQueryResponseBody = await caseQueryResponse.json();
    expect(caseQueryResponse.status()).toBe(200);
    expect(caseQueryResponseBody.records.length).toBe(1);
    const caseID = caseQueryResponseBody.records[0].Id;
    const caseRecord = caseQueryResponseBody.records[0];
    expect(caseRecord.CaseNumber).toBe(caseNumber);
    expect(caseRecord.Status).toBe(caseStatus);
    expect(caseRecord.Priority).toBe(casePriority);
    expect(caseRecord.Origin).toBe(caseOrigin);
    console.log('Case ID:', caseID);

    const caseAssociation = await request.patch(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Case/${caseID}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        data: {
            AccountId: accountID,
            ContactId: contactID
        }
    });
    expect(caseAssociation.status()).toBe(204);



    // Data - clean up
    // Delete Case via API
    const caseDelete = await request.delete(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Case/${caseID}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },

    });
    expect(caseDelete.status()).toBe(204);
    console.log('Case deleted successfully!');

    // Delete Contact via API
    const contactDelete = await request.delete(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Contact/${contactID}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },

    });
    expect(contactDelete.status()).toBe(204);
    console.log('Contact deleted successfully!');

    // Delete Account via API
    const accountDelete = await request.delete(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Account/${accountID}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },

    });
    expect(accountDelete.status()).toBe(204);
    console.log('Account deleted successfully!');

});

