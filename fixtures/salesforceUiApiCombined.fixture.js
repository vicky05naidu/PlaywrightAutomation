const {test : uiTest} = require('../fixtures/salesforceLogin.fixture');
const {test : apiTest} = require('../fixtures/salesforceApiAuth.fixture'); 

const {mergeTests, expect } = require('@playwright/test');

const test = mergeTests(uiTest, apiTest);

module.exports = { test, expect };
