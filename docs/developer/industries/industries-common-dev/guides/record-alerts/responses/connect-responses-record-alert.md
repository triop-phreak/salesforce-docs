---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c8b8e0d0f974e8ccca80133e9ec4453cb0a108270e8248b321b8e1a954a0c4e
title: Record Alert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/responses/connect-responses-record-alert.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5470cb87a1ee7d9108d495f9b1e55cf843a7c8db562966c86ae7bcd896a11811
products:
  - Industry Solutions
---

# Record Alert

Output representation of the details of a record alert.

| Property Name             | Type                                                                                            | Description                                                                                                                              | Filter Group and Version | Available Version |
| ------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actions`                 | [Record Alert Action Info Collection](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-action-info-collection.md) | Represents the details of an action taken on a record alert.                                                                             | Small, 54.0              | 54.0              |
| `active`                  | Boolean                                                                                         | Indicates whether a record alert is active (`true`) or not (`false`).                                                                    | Small, 54.0              | 54.0              |
| `description`             | String                                                                                          | The description of a record alert.                                                                                                       | Small, 54.0              | 54.0              |
| `effectiveDate`           | String                                                                                          | The start date and time from when an active record alert is in effect.                                                                   | Small, 54.0              | 54.0              |
| `id`                      | String                                                                                          | The record alert ID.                                                                                                                     | Small, 54.0              | 54.0              |
| `parentId`                | String                                                                                          | The parent ID of a record alert.                                                                                                         | Small, 54.0              | 54.0              |
| `recordAlertCategoryName` | String                                                                                          | The category name of a record alert.                                                                                                     | Small, 54.0              | 54.0              |
| `severity`                | String                                                                                          | Indicates the degree of impact of a record alert.<br>Possible values are:<br><ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>  | Small, 54.0              | 54.0              |
| `source`                  | String                                                                                          | Identifies the source system that generated the record alert.<br>Possible values are:<br><ul><li>`External`</li><li>`Internal`</li></ul> | Small, 54.0              | 54.0              |
| `sourceSystemId`          | String                                                                                          | The ID of the source system that this record alert was sourced from.                                                                     | Small, 54.0              | 54.0              |
| `subject`                 | String                                                                                          | The subject line of a record alert.                                                                                                      | Small, 54.0              | 54.0              |
| `validUntilDate`          | String                                                                                          | The date and time from when a record alert is no longer valid.                                                                           | Small, 54.0              | 54.0              |
| `whatId`                  | String                                                                                          | The Salesforce object record ID on which a record alert is created.                                                                      | Small, 54.0              | 54.0              |
