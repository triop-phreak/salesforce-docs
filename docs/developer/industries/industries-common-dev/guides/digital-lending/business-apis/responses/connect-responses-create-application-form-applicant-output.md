---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ef91366859a7796035406c355f23e0cf372e356d45920d95f5f537bf54d40a3
title: Create Application Form Applicant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-create-application-form-applicant-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-application-form-applicant-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19ba0d11305f97dae90ca35bb034e81ede6dc38924ecc3ad895ba151baebaafb
products:
  - Industry Solutions
---

# Create Application Form Applicant

Output representation of the request to create the application form applicant.

| Property Name                | Type                                                                                                                             | Description                                                               | Filter Group and Version | Available Version |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `applicantId`                | String                                                                                                                           | Applicant ID associated to the application form.                          | Small, 61.0              | 61.0              |
| `partyCredit​Profile`        | String[]                                                                                                                         | Credit scores for the party.                                              | Small, 61.0              | 61.0              |
| `partyExpense`               | String[]                                                                                                                         | Expense details for the party.                                            | Small, 61.0              | 61.0              |
| `partyFinancial​Asset`       | [Create Application Form Party Financial Asset](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-app-form-party-financial-asset-output.md)[]             | Party financial asset associated to the application form applicant.       | Small, 61.0              | 61.0              |
| `partyFinancial​Liability`   | [Create Application Form Party Financial Liability](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-app-form-party-financial-liability-output.md)[]     | Party financial liability associated to the application form applicant.   | Small, 61.0              | 61.0              |
| `partyIdentity​Verification` | [Create Application Form Party Identity Verification](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-app-form-party-identity-verification-output.md)[] | Party identity verification associated to the application form applicant. | Small, 61.0              | 61.0              |
| `partyIncome`                | String[]                                                                                                                         | Income details for the party.                                             | Small, 61.0              | 61.0              |
| `partyProfile​Address`       | String[]                                                                                                                         | Details about the address of the party.                                   | Small, 61.0              | 61.0              |
| `partyProfileId`             | String                                                                                                                           | Party profile ID associated to the application form.                      | Small, 61.0              | 61.0              |
| `partyProfile​Risk`          | String[]                                                                                                                         | Details about the risk assessment done for a party.                       | Small, 61.0              | 61.0              |
| `person​Employment`          | String[]                                                                                                                         | Details about a person’s employment.                                      | Small, 61.0              | 61.0              |
