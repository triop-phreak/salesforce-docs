---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1637cf2c2c1cceff6b0639f90b13f4df1e907e1d854b6ad31d2bcc032195b541
title: Application Form Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-application-form-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-application-form-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c26147fd6d0c856f043192598f10d1ce074c2a5a55413329ff284b81b424f93e
products:
  - Industry Solutions
---

# Application Form Result

Output representation of the application form result.

| Property Name                       | Type                                                                                | Description                                                                              | Filter Group and Version | Available Version |
| ----------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `accountId`                         | String                                                                              | ID of the account.                                                                       | Small, 61.0              | 61.0              |
| `branchUnitId`                      | String                                                                              | Branch unit that owns the application.                                                   | Small, 61.0              | 61.0              |
| `createdById`                       | String                                                                              | ID of the user who created the record.                                                   | Small, 61.0              | 61.0              |
| `createdDate`                       | String                                                                              | Date the record was created.                                                             | Small, 61.0              | 61.0              |
| `customFields`                      | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form.                                           | Small, 61.0              | 61.0              |
| `id`                                | String                                                                              | Unique identifier of the application form.                                               | Small, 61.0              | 61.0              |
| `intakeChannel​Type`                | String                                                                              | Type of channel through which the application form is received.                          | Small, 61.0              | 61.0              |
| `lastModified​ById`                 | String                                                                              | ID of the user who last modified this record.                                            | Small, 61.0              | 61.0              |
| `lastModified​Date`                 | String                                                                              | Date and time when a user last modified this record.                                     | Small, 61.0              | 61.0              |
| `leadId`                            | String                                                                              | Lead that's associated with the application.                                             | Small, 61.0              | 61.0              |
| `name`                              | String                                                                              | Name of the application form.                                                            | Small, 61.0              | 61.0              |
| `opportunityId`                     | String                                                                              | Opportunity that's associated with the application.                                      | Small, 61.0              | 61.0              |
| `ownerId`                           | String                                                                              | ID of the user who owns this record.                                                     | Small, 61.0              | 61.0              |
| `recordTypeId`                      | String                                                                              | ID of the record type assigned to this object.                                           | Small, 61.0              | 61.0              |
| `stage`                             | String                                                                              | Stage of the application form product that the applicant submitted.                      | Small, 61.0              | 61.0              |
| `thirdParty​LoanProvider​AccountId` | String                                                                              | Third-party loan provider account that's associated with the application.                | Small, 61.0              | 61.0              |
| `tierType`                          | String                                                                              | Tier type of an application form, based on which the offer terms are evaluated.          | Small, 61.0              | 61.0              |
| `totalDebtTo​IncomePercent`         | Double                                                                              | Cumulative debt to income percentage for all applicants related to the application form. | Small, 61.0              | 61.0              |
| `totalIncomeTo​ExpenseRatio`        | Double                                                                              | Cumulative income to expense ratio for all applicants related to the application form.   | Small, 61.0              | 61.0              |
| `totalLoanTo​ValuePercent`          | Double                                                                              | Cumulative loan to value percentage for all applicants related to the application form.  | Small, 61.0              | 61.0              |
| `usageType`                         | String                                                                              | Usage type of the application form.                                                      | Small, 61.0              | 61.0              |
