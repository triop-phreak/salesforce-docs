---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21feb2e99f77118406ee3e84a0ba0233f5c7c1e7ca242035757d9dfe059e0254
title: WeeklyRecurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/weeklyrecurrence.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/weeklyrecurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9080617410498f82f0115fc6038bcd8643569cfdfccf0245235a394e34c21d02
products:
  - Marketing Cloud Engagement
---
# WeeklyRecurrence

Defines a weekly recurrence pattern.

## Properties

| Name                          | Data Type                                                             | Description                                                                  |
| ----------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `Sunday`                      | Boolean                                                               | Indicates whether a weekly recurrence happens on a Sunday.                   |
| `Monday`                      | Boolean                                                               | Indicates whether a weekly recurrence happens on a Monday.                   |
| `Tuesday`                     | Boolean                                                               | Indicates whether a weekly recurrence happens on a Tuesday.                  |
| `Wednesday`                   | Boolean                                                               | Indicates whether a weekly recurrence happens on a Wednesday.                |
| `Thursday`                    | Boolean                                                               | Indicates whether a weekly recurrence happens on a Thursday.                 |
| `Friday`                      | Boolean                                                               | Indicates whether a weekly recurrence happens on a Friday.                   |
| `Saturday`                    | Boolean                                                               | Indicates whether a weekly recurrence happens on a Saturday.                 |
| `WeekInterval`                | Int                                                                   | Specifies the interval of weekly recurrence.                                 |
| `WeeklyRecurrencePatternType` | [WeeklyRecurrencePatternTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/weeklyrecurrencepatterntypeenum.md) | Specifies the type of weekly recurrence. The only possible value is `ByDay`. |
