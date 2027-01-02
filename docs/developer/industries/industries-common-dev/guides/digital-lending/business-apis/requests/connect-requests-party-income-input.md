---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41ac93f61860648e7454f915148c28f9cc7f251013cce8292475f271c058be5d
title: Party Income Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-income-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-income-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41c501e41e4d196329c5b96ac5d91e83202373cdc38ba47730a1290a80def211
products:
  - Industry Solutions
---

# Party Income Input

Input representation of the details of the party income.

## Properties

| Name                  | Type                                                                             | Description                                                                                               | Required or Optional | Available Version |
| --------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `currencyIsoCode`     | String                                                                           | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`        | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the party income.                                                                | Optional             | 61.0              |
| `incomeAmount`        | Double                                                                           | Amount of the party income.                                                                               | Required             | 60.0              |
| `incomeAsOfDate`      | String                                                                           | Timestamp for when the income was last retrieved from an external data source.                            | Optional             | 61.0              |
| `incomeFrequency`     | String                                                                           | Frequency of the party’s income.                                                                          | Optional             | 61.0              |
| `incomeSourceId`      | String                                                                           | Source of the party’s income.                                                                             | Optional             | 61.0              |
| `incomeType`          | String                                                                           | Type of income such as salary, commissions, and rentals.                                                  | Required             | 60.0              |
| `isReadOnly`          | Boolean                                                                          | Indicates whether the party income is read only (`true`) or not (`false`).                                | Optional             | 61.0              |
| `recordTypeId`        | String                                                                           | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
| `relatedPerson`       | String                                                                           | Indicates whether to associate the record to an Applicant or Party Profile record.                        | Required             | 61                |
| `usageType`           | String                                                                           | Usage type of the party income.                                                                           | Required             | 61.0              |
| `verification​Status` | String                                                                           | Status of the information verification.                                                                   | Optional             | 61.0              |
