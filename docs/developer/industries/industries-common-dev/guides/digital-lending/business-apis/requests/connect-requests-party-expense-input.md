---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: affeabb000a66f8b19bf429405f8c4924b4478e4323787a0ac50ae62043f2fff
title: Party Expense Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-expense-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-expense-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa8627d453696df0dc63d552f1714c19eb91336d4a7213f024e57826e7918d0d
products:
  - Industry Solutions
---

# Party Expense Input

Input representation of the party expense.

## Properties

| Name                         | Type                                                                             | Description                                                                                               | Required or Optional | Available Version |
| ---------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `currencyIsoCode`            | String                                                                           | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`               | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the party expense.                                                               | Optional             | 61.0              |
| `expenseAs​OfDate`           | String                                                                           | Date of the expense.                                                                                      | Optional             | 61.0              |
| `isReadOnly`                 | Boolean                                                                          | Indicates whether the party expense is read only (`true`) or not (`false`).                               | Optional             | 61.0              |
| `partyFinancial​LiabilityId` | String                                                                           | ID of the party financial liability record.                                                               | Optional             | 61.0              |
| `recordTypeId`               | String                                                                           | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
| `recurrence​Interval`        | String                                                                           | Interval after which the expense is incurred.                                                             | Optional             | 61.0              |
| `relatedPerson`              | String                                                                           | Indicates whether to associate the record to an Applicant or Party Profile record.                        | Required             | 61                |
| `totalAmount`                | Double                                                                           | Total expense amount.                                                                                     | Required             | 61.0              |
| `type`                       | String                                                                           | Type of expense.                                                                                          | Required             | 61.0              |
| `usageType`                  | String                                                                           | Usage type of the party expense.                                                                          | Required             | 61.0              |
| `verification​Status`        | String                                                                           | Indicates whether the party expense is verified (`true`) or not (`false`).                                | Optional             | 61.0              |
