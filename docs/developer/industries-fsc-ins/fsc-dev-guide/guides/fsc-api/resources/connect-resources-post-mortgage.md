---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cdaa833c9af86a5ccc172fa869056ab552903ce0f5cee8b201588e1ecc1fe28
title: Mortgage Applications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-post-mortgage.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-post-mortgage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cfe96dbbb6851b4a16d032ff12104595496c996096b160c2f6a4244865a8bdc
products:
  - Financial Services
---

# Mortgage Applications

Create mortgage applications using the POST method.

A single API call lets you:

-   Create records for objects like `ResidentialLoanApplication, LoanApplicant LoanApplicantAddress, LoanApplicantAsset, LoanApplicantDeclaration, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicantLiability, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty,` and `LoanApplicationTitleHolder`.
-   Add your org’s custom fields with the `extendedFields` property for mortgage applications, borrowers, declarations, incomes, addresses, financial transactions, liabilities, assets, properties, and title holders information.
-   Use IDs from external systems with the `externalId` parameter for mortgage applications, borrowers, declarations, incomes, addresses, financial transactions, liabilities, assets, properties, and title holders.

## Resource


```nolang
/connect/financialservices/mortgages
```

## Available Version

48.0

## Authentication

Use OAuth to connect to Salesforce and get an access token. Pass the access token in your requests.

## HTTP Methods

POST

## Request Body for POST

[Mortgage Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-mortgage-input.md)
