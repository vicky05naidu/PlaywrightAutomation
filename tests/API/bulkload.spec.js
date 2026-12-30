// load 50 accounts, contacts and cases via bulk load API
const { test, expect } = require('../../fixtures/salesforceApiAuth.fixture');
const { bulkTestdata } = require('../testdata/bulkTestData');

test('Bulk data creation via API', async ({ request, salesforceApiAuth }) => {

    test.setTimeout(600000);
    const { instanceUrl, accessToken } = salesforceApiAuth;

    //Store IDs
    const accountIds = [];
    const contactIds = [];
    const caseIds = [];

    //Account creation (50) via api
    try {
        for (const data of bulkTestdata) {
            const accountResponse = await request.post(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Account`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                data: data.account
            });
            expect(accountResponse.status()).toBe(201);
            const accountResponseBody = await accountResponse.json();
            accountIds.push(accountResponseBody.id);
        }
        console.log(`Successfully created ${accountIds.length} Accounts`);


        //Contact creation (50) via api
        for (const data of bulkTestdata) {
            const contactResponse = await request.post(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Contact`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                data: data.contact
            });

            
            const contactResponseBody = await contactResponse.json();
            if (contactResponse.status() !== 201) {
                console.log('Contact creation failed!');
                console.log('Status:', contactResponse.status());
                console.log('Response:', JSON.stringify(contactResponseBody, null, 2));
            }

            expect(contactResponse.status()).toBe(201);
            contactIds.push(contactResponseBody.id);
        }
        console.log(`Successfully created ${contactIds.length} Contacts`);

        //Contact-Account Relationship
        for (let i = 0; i < 50; i++) {
            const AccountContactRelation = await request.patch(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Contact/${contactIds[i]}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                data: {
                    AccountId: accountIds[i]
                }
            });
            expect(AccountContactRelation.status()).toBe(204);
        }
        console.log('Account & Contacts are associated');

        //Case creation 50 via API
        for (const data of bulkTestdata) {
            const caseResponse = await request.post(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Case`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                data: data.case
            });
            expect(caseResponse.status()).toBe(201);
            const caseResponseBody = await caseResponse.json();
            caseIds.push(caseResponseBody.id);
        }
        console.log(`Successfully created ${caseIds.length} Cases`);


        // Case - Acc/Con Relation via api
        for (let i = 0; i < 50; i++) {
            const CaseAccountContactRelation = await request.patch(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Case/${caseIds[i]}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                data: {
                    AccountId: accountIds[i],
                    ContactId: contactIds[i]
                }
            });
            expect(CaseAccountContactRelation.status()).toBe(204);
        }
        console.log('Accounts & Contacts are associated with Cases');

        expect(accountIds.length).toBe(50);
        expect(contactIds.length).toBe(50);
        expect(caseIds.length).toBe(50);
    }
    finally {
        console.log('starting clean up');
        //Delete  Cases
        for (let id of caseIds) {
            const deleteCase = await request.delete(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Case/${id}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            });
            expect(deleteCase.status()).toBe(204);
        }

        // Delete Contacts
        for (let id of contactIds) {
            const deleteContact = await request.delete(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Contact/${id}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            });
            expect(deleteContact.status()).toBe(204);
        }

        for (let id of accountIds) {
            const deleteAccount = await request.delete(`${instanceUrl}/services/data/${process.env.SF_API_VERSION}/sobjects/Account/${id}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            });
            expect(deleteAccount.status()).toBe(204);
        }
    }
});
