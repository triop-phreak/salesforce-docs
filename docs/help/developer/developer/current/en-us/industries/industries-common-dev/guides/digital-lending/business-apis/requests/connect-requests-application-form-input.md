---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 816f28cba728d53a43e6e8cf631ea95a0f56683681f97cb469a690911ba3bcd4
title: Application Form Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-application-form-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f94d96f8092fe3f7b09b778103c6e06dafe9c08c6c847d8408aca5e405e461a0
products:
  - Industry Solutions
---

# Application Form Input

Input representation of the application form.

## Properties

| Name                                | Type                                                                             | Description                                                                                                                     | Required or Optional | Available Version |
| ----------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `accountId`                         | String                                                                           | ID of the account.                                                                                                              | Optional             | 61.0              |
| `branchUnitId`                      | String                                                                           | Branch unit that owns the application.                                                                                          | Optional             | 61.0              |
| `customFields`                      | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the application form.                                                                                  | Optional             | 61.0              |
| `intakeChannel​Type`                | String                                                                           | Channel type of the application form submission.                                                                                | Optional             | 61.0              |
| `leadId`                            | String                                                                           | Lead that's associated with the application.                                                                                    | Optional             | 61.0              |
| `opportunityId`                     | String                                                                           | Opportunity that's associated with the application.                                                                             | Optional             | 61.0              |
| `recordTypeId`                      | String                                                                           | ID of the record type assigned to this object.                                                                                  | Optional             | 61.0              |
| `stage`                             | String                                                                           | Stage of the application for a product that’s submitted by the applicant.                                                       | Optional             | 61.0              |
| `thirdParty​LoanProvider​AccountId` | String                                                                           | Third party loan provider account that's associated with the application.                                                       | Optional             | 61.0              |
| `tierType`                          | String                                                                           | Tier type of an application form, based on which the offer terms are evaluated.                                                 | Optional             | 61.0              |
| `totalDebtTo​IncomePercent`         | Double                                                                           | Cumulative debt to income percentage for all applicants related to the application form.                                        | Optional             | 61.0              |
| `totalIncomeTo​ExpenseRatio`        | Double                                                                           | Ratio of the applicant's debt to income, as an input for the Underwriter to decide the applicant's eligibility (India Lending). | Optional             | 61.0              |
| `totalLoanTo​ValuePercent`          | Double                                                                           | Cumulative loan to value percentage for all applicants related to the application form.                                         | Optional             | 61.0              |
| `usageType`                         | String                                                                           | Usage type of the application form.                                                                                             | Required             | 61.0              |
