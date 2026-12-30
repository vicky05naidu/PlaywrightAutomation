::: {align="center"}
# Salesforce Service Cloud Automation Framework

### End-to-end UI & REST API automation using Playwright + JavaScript

**A portfolio project demonstrating authentication, reusable test
architecture, business-workflow validation, API testing, SOQL
verification, bulk data handling, and test-data cleanup.**

`<br/>`{=html}

![Playwright](https://img.shields.io/badge/Playwright-JavaScript-2EAD33?logo=playwright&logoColor=white)
![Salesforce](https://img.shields.io/badge/Salesforce-Service%20Cloud-00A1E0?logo=salesforce&logoColor=white)
![API](https://img.shields.io/badge/Testing-REST%20API-blue)
![Framework](https://img.shields.io/badge/Design-Page%20Object%20Model-6A5ACD)
![Status](https://img.shields.io/badge/Project-Portfolio%20Framework-informational)
:::

------------------------------------------------------------------------

## Table of Contents

-   [Project Overview](#-project-overview)
-   [Objectives](#-objectives)
-   [Technology Stack](#-technology-stack)
-   [Framework Highlights](#-framework-highlights)
-   [Automated Scenarios](#-automated-scenarios)
-   [Architecture](#-architecture)
-   [Authentication Strategy](#-authentication-strategy)
-   [API Automation Approach](#-api-automation-approach)
-   [Test Data and Cleanup](#-test-data-and-cleanup)
-   [Getting Started](#-getting-started)
-   [Environment Configuration](#-environment-configuration)
-   [Execution Commands](#-execution-commands)
-   [Reports and Debugging](#-reports-and-debugging)
-   [Engineering Practices](#-engineering-practices)
-   [Future Enhancements](#-future-enhancements)

------------------------------------------------------------------------

## 🚀 Project Overview

This project is an end-to-end automation framework built to test
Salesforce Service Cloud using **Playwright with JavaScript**.

It combines browser-based UI automation and direct REST API testing in
one framework. The goal is to validate complete customer-service
workflows---not just individual page elements---including record
creation, relationships, backend data, and cleanup.

The framework uses reusable Page Object Model (POM) classes, custom
Playwright fixtures, environment-based configuration, automated
authentication, and API-driven test data operations.

> **Core principle:** Validate the business workflow through the UI,
> verify data through APIs, and leave the Salesforce org clean after
> execution.

## 🎯 Objectives

-   Automate important Salesforce Service Cloud workflows.
-   Combine UI and API testing for end-to-end business validation.
-   Reuse authenticated browser sessions to avoid logging in for every
    UI test.
-   Authenticate API requests using Salesforce OAuth 2.0.
-   Validate Salesforce records and relationships through REST APIs and
    SOQL.
-   Create and manage bulk test data programmatically.
-   Keep credentials and authentication secrets outside source code.
-   Make tests maintainable through POM, fixtures, and reusable
    utilities.

## 🧰 Technology Stack

  -----------------------------------------------------------------------
  Area                                Technology
  ----------------------------------- -----------------------------------
  Programming language                JavaScript

  UI automation                       Playwright

  API automation                      Playwright API testing (`request` /
                                      `APIRequestContext`)

  CRM under test                      Salesforce Developer Edition --
                                      Service Cloud

  UI design pattern                   Page Object Model (POM)

  Test architecture                   Playwright Test and custom fixtures

  UI authentication                   Username/password + TOTP
                                      verification

  Browser session reuse               Playwright `storageState`

  API authentication                  Salesforce OAuth 2.0 Client
                                      Credentials Flow

  Backend validation                  Salesforce REST API and SOQL

  Configuration and secrets           `.env` and `dotenv`

  Test reporting                      Playwright HTML Reporter

  Source control                      Git
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## ✨ Framework Highlights

### 1. Combined UI and API testing

The framework can use the UI to perform user-facing actions and APIs to
create, retrieve, update, or validate Salesforce records. This provides
coverage across both the presentation and data layers.

### 2. Reusable Page Object Model

Salesforce login and application navigation are encapsulated in
page-object methods instead of being repeated in test cases.

### 3. Custom Playwright fixtures

Custom fixtures provide reusable dependencies such as:

-   Salesforce login page object.
-   Authenticated Salesforce API context.
-   Combined UI and API test setup.

This keeps test cases focused on the scenario rather than repetitive
setup code.

### 4. Automated authentication

-   UI authentication uses TOTP-based verification.
-   The authenticated browser session is saved as Playwright storage
    state.
-   API authentication obtains an OAuth access token programmatically.
-   Credentials and secrets are read from environment variables.

### 5. Data-driven testing

Bulk test data is generated programmatically using JavaScript. Unique
execution-based values help avoid duplicate-record conflicts when tests
are rerun.

### 6. Cleanup and isolation

Created record IDs are collected during execution and used for cleanup
in a `finally` block, so cleanup is attempted even when an assertion or
request fails.

------------------------------------------------------------------------

## 🧪 Automated Scenarios

The project focuses on three core business and technical scenarios.

### Scenario 1 --- End-to-End Customer Onboarding

**Objective:** Validate customer onboarding across the UI and API
layers.

  -----------------------------------------------------------------------
  Step                    Action                  Layer
  ----------------------- ----------------------- -----------------------
  1                       Authenticate to         UI
                          Salesforce              

  2                       Create an Account       API

  3                       Create a Contact        API

  4                       Associate the Contact   API
                          with the Account        

  5                       Create a Case through   UI
                          Salesforce UI           

  6                       Update Case fields such UI / API, according to
                          as Priority and Status  the test flow

  7                       Retrieve and validate   API
                          the created records and 
                          relationships           
  -----------------------------------------------------------------------

**What this demonstrates:** Cross-layer workflow automation, Salesforce
object relationships, reusable authentication, and backend verification.

### Scenario 2 --- Real-Time SOQL Validation

**Objective:** Verify Salesforce records directly against backend data.

The scenario uses Salesforce API access to execute SOQL queries and
validate the returned records and field values.

**What this demonstrates:**

-   SOQL-based data verification.
-   REST API request and response handling.
-   Backend validation independent of the UI.
-   Validation of Salesforce object data.

### Scenario 3 --- Bulk Data Creation and Validation

**Objective:** Create and validate a set of related Salesforce records
through APIs.

  Record type     Target volume
  ------------- ---------------
  Accounts                   50
  Contacts                   50
  Cases                      50
  **Total**             **150**

**Workflow:**

1.  Generate 50 sets of test data using JavaScript.
2.  Create 50 Accounts through the Salesforce REST API.
3.  Capture the Account IDs returned by Salesforce.
4.  Create 50 Contacts and capture their IDs.
5.  Associate each Contact with its corresponding Account.
6.  Create 50 Cases.
7.  Associate Cases with the corresponding Account and Contact.
8.  Validate successful creation and record counts.
9.  Delete the created Cases, Contacts, and Accounts.

**What this demonstrates:** Data-driven API automation, dynamic test
data, Salesforce relationships, response parsing, bulk-style record
processing, and cleanup.

> The current implementation sends individual REST API requests in
> loops. It demonstrates creation and management of 150 records; it is
> not Salesforce Bulk API 2.0 ingestion.

------------------------------------------------------------------------

## 🏗️ Architecture

The framework is organized by responsibility so that test scenarios,
page objects, fixtures, test data, and utilities can evolve
independently.

``` text
SalesforceAutomationPlaywright/
│
├── fixtures/
│   ├── salesforceUiLogin.fixture.js
│   ├── salesforceApiAuth.fixture.js
│   └── salesforceUiApiCombined.fixture.js
│
├── pageobjects/
│   └── salesforceLoginPage.js
│
├── utils/
│   ├── authenticator.js
│   └── salesforceAuth.js
│
├── tests/
│   ├── API/
│   │   └── bulkload.spec.js
│   │
│   ├── UI/
│   │   └── [UI test specifications]
│   │
│   ├── UI_API/
│   │   └── CustomerOnboard.spec.js
│   │
│   └── testdata/
│       └── bulkTestData.js
│
├── playwright/
│   └── .auth/
│       └── salesforce.json
│
├── auth.setup.js
├── playwright.config.js
├── .env
├── .gitignore
└── package.json
```

*The tree represents the framework's logical organization. Adapt
filenames or folders to match the current working copy.*

### Component responsibilities

  --------------------------------------------------------------------------
  Component                              Responsibility
  -------------------------------------- -----------------------------------
  `playwright.config.js`                 Test discovery, projects, setup
                                         dependency, browser configuration,
                                         workers, and reporting

  `auth.setup.js`                        Performs UI login and saves
                                         authenticated browser state

  `salesforceLoginPage.js`               Encapsulates Salesforce login and
                                         navigation actions

  `authenticator.js`                     Generates the TOTP verification
                                         code

  `salesforceAuth.js`                    Handles Salesforce OAuth token
                                         generation

  `salesforceUiLogin.fixture.js`         Provides the login page object and
                                         application navigation

  `salesforceApiAuth.fixture.js`         Provides authenticated API access
                                         to tests

  `salesforceUiApiCombined.fixture.js`   Combines UI and API dependencies

  `bulkTestData.js`                      Generates data for bulk
                                         record-creation tests

  `tests/`                               Contains scenario-based UI, API,
                                         and combined tests
  --------------------------------------------------------------------------

------------------------------------------------------------------------

## 🔐 Authentication Strategy

The framework separates browser authentication from API authentication
because they serve different purposes.

### UI authentication --- TOTP + Storage State

1.  Navigate to the Salesforce login URL.
2.  Enter the Salesforce username and password.
3.  Generate a time-based one-time password (TOTP) using the
    authenticator utility.
4.  Complete verification.
5.  Confirm successful login.
6.  Save the authenticated browser context using Playwright
    `storageState`.
7.  Reuse the saved session in dependent Chromium tests.

**Authentication flow:**

``` text
Playwright Setup Project
        |
        v
Salesforce Login Page
        |
        v
Username + Password
        |
        v
TOTP Verification
        |
        v
Successful Login
        |
        v
Save storageState
        |
        v
playwright/.auth/salesforce.json
        |
        v
Chromium Test Project
        |
        v
Reuse Authenticated Session
```

This avoids repeating the full login and OTP flow for every UI test.

### API authentication --- OAuth 2.0 Client Credentials

API tests obtain an access token using Salesforce OAuth 2.0 Client
Credentials Flow.

The authentication utility sends a token request to the Salesforce OAuth
token endpoint using the External Client App credentials.

The response provides:

-   `access_token` --- used to authorize API requests.
-   `instance_url` --- the Salesforce instance used for subsequent API
    calls.

The token is then supplied in the request header:

``` http
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Why keep UI and API authentication separate?**

  -----------------------------------------------------------------------
  UI authentication                   API authentication
  ----------------------------------- -----------------------------------
  Establishes a browser session       Obtains an OAuth access token

  Uses username, password, and TOTP   Uses client ID and client secret

  Saves Playwright storage state      Uses bearer-token authorization

  Supports browser interactions       Supports REST API and SOQL
                                      operations
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 🔌 API Automation Approach

The framework uses Playwright's API request capabilities to interact
with Salesforce REST endpoints.

Examples of operations covered:

  Operation                            Salesforce object / endpoint
  ------------------------------------ --------------------------------
  Create Account                       `sobjects/Account`
  Create Contact                       `sobjects/Contact`
  Update Contact relationship          `sobjects/Contact/{recordId}`
  Create Case                          `sobjects/Case`
  Update Case relationship or fields   `sobjects/Case/{recordId}`
  Delete records                       `sobjects/{Object}/{recordId}`
  Query records                        `query/?q=<SOQL>`

Typical API test flow:

``` text
Get OAuth Access Token
        |
        v
Prepare Request Headers
        |
        v
Send REST API Request
        |
        v
Validate HTTP Status
        |
        v
Parse JSON Response
        |
        v
Capture Salesforce Record ID
        |
        v
Validate Record / Relationship
        |
        v
Cleanup Test Data
```

The framework validates response status codes and uses returned
Salesforce record IDs for subsequent operations.

------------------------------------------------------------------------

## 🧹 Test Data and Cleanup

Reliable test data is important because Salesforce duplicate rules and
existing records can affect repeatability.

The bulk scenario generates unique data for each execution, rather than
reusing fixed Contact names and email addresses.

For example:

``` javascript
const executionId = Date.now();

const bulkTestdata = Array.from({ length: 50 }, (_, i) => {
    const num = i + 1;

    return {
        account: {
            Name: `Account_${executionId}_${num}`
        },
        contact: {
            FirstName: 'Contact',
            LastName: `Person_${executionId}_${num}`,
            Email: `contact${executionId}_${num}@example.com`
        },
        case: {
            Subject: `Bulk_Case_${executionId}_${num}`,
            Status: 'New',
            Origin: 'Phone',
            Priority: 'Medium'
        }
    };
});
```

### Cleanup strategy

The test stores the IDs returned by Salesforce during record creation.
Cleanup is placed inside a `finally` block.

Recommended deletion order:

1.  Cases
2.  Contacts
3.  Accounts

This order removes dependent records before their parent records.

**Why this matters:** Test execution should not leave unnecessary
records in the Salesforce Developer Org, and repeated runs should not
fail because of stale test data.

------------------------------------------------------------------------

## ⚙️ Getting Started

### Prerequisites

-   Node.js and npm installed.
-   A Salesforce Developer Edition org with Service Cloud access.
-   Salesforce External Client App configured for OAuth Client
    Credentials Flow.
-   TOTP configured for the Salesforce automation user.
-   Playwright project dependencies installed.

### 1. Clone the project

``` bash
git clone <your-repository-url>
cd SalesforceAutomationPlaywright
```

### 2. Install dependencies

``` bash
npm install
```

If Playwright is not already installed in the project:

``` bash
npm install -D @playwright/test
npx playwright install chromium
```

Install `dotenv` and the TOTP library used by your authenticator utility
if they are not already listed in `package.json`.

### 3. Configure environment variables

Create a `.env` file in the project root. Refer to the next section for
the required variable names.

### 4. Run the tests

``` bash
npx playwright test
```

The configured setup project runs before the Chromium project because
Chromium depends on the setup project.

------------------------------------------------------------------------

## 🔑 Environment Configuration

Keep credentials and secrets in `.env`, not in test files.

Example variable template:

``` env
# Salesforce UI
SF_URL=
SF_USERNAME=
SF_PASSWORD=
SF_TOTP_SECRET=

# Salesforce API
SF_MY_DOMAIN_URL=
SF_API_VERSION=

# Salesforce OAuth Client Credentials
SF_CLIENT_ID=
SF_CLIENT_SECRET=
```

Use the correct Salesforce My Domain URL and API version for your org.

**Security checklist:**

-   Add `.env` to `.gitignore`.
-   Add `playwright/.auth/` to `.gitignore`.
-   Never commit Salesforce passwords, TOTP secrets, client secrets,
    access tokens, or authenticated storage-state files.
-   Use a dedicated automation user and appropriately restricted
    permissions where possible.
-   Keep `.env.example` limited to variable names and placeholder
    values.

------------------------------------------------------------------------

## ▶️ Execution Commands

  -------------------------------------------------------------------------------------------------------------------
  Purpose                             Command
  ----------------------------------- -------------------------------------------------------------------------------
  Run all configured tests            `npx playwright test`

  Run tests in headed mode            `npx playwright test --headed`

  Run only Chromium project           `npx playwright test --project=chromium`

  Run bulk API scenario               `npx playwright test tests/API/bulkload.spec.js --project=chromium`

  Run customer onboarding scenario    `npx playwright test tests/UI_API/CustomerOnboard.spec.js --project=chromium`

  Open Playwright HTML report         `npx playwright show-report`

  Open Playwright UI mode             `npx playwright test --ui`
  -------------------------------------------------------------------------------------------------------------------

*Adjust test paths if your local folder or filenames differ.*

------------------------------------------------------------------------

## 📊 Reports and Debugging

The framework uses Playwright's HTML reporter.

The configuration also enables:

-   **Screenshots on failure** --- captures the page when a test fails.
-   **Trace on first retry** --- provides execution details for retry
    attempts.
-   **CI retries** --- configured for CI runs.
-   **Project dependencies** --- ensures authentication setup completes
    before dependent browser tests.

Useful debugging commands:

``` bash
npx playwright test --debug
```

``` bash
npx playwright show-report
```

For API failures, inspect:

-   HTTP status code.
-   Salesforce JSON error response.
-   Request payload.
-   Salesforce object and field API names.
-   OAuth token validity and permissions.
-   Salesforce validation and duplicate rules.

------------------------------------------------------------------------

## 🧠 Engineering Practices Demonstrated

This project is designed to demonstrate practical automation engineering
skills:

-   Page Object Model and reusable page methods.
-   Playwright custom fixtures and dependency injection.
-   Separation of UI and API authentication.
-   TOTP-based browser login automation.
-   OAuth 2.0 token-based API authentication.
-   REST API request and response handling.
-   JSON response parsing and record-ID management.
-   SOQL-based backend validation.
-   Dynamic, data-driven test generation.
-   Salesforce Account, Contact, and Case relationships.
-   Failure diagnostics and cleanup using `try/finally`.
-   Environment-based configuration and secret management.
-   Playwright projects, setup dependencies, and HTML reporting.

------------------------------------------------------------------------

## 🔭 Future Enhancements

Potential next steps to strengthen the framework:

-   Integrate automated execution into GitHub Actions.
-   Add controlled parallel execution and test isolation.
-   Expand negative API scenarios and validation-rule coverage.
-   Add reusable API service classes for Salesforce objects.
-   Add stronger cleanup safeguards and cleanup-result reporting.
-   Extend SOQL assertions for field-level and relationship validation.
-   Evaluate Salesforce Bulk API 2.0 for true bulk ingestion.
-   Add CI report and artifact retention.

------------------------------------------------------------------------

::: {align="center"}
### Built to demonstrate practical Salesforce QA automation

**Playwright · JavaScript · Salesforce Service Cloud · UI + API
Testing**

*Focus: maintainable automation, end-to-end business validation, and
reliable test data management.*
:::
