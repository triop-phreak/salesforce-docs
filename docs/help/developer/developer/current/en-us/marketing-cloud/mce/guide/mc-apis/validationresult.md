---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aff564b56058ac8d1ab4cb9f66e11cfeb0df4be8ce311541d3b5870b0b789e2b
title: ValidationResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/validationresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/validationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1af74c916af591356d670e9a0355004a016762a6af4d0fe3d042344ce4d187a0
products:
  - Marketing Cloud Engagement
---
# ValidationResult

Contains specific results of validation call.

## Properties

| Name            | Data Type                          | Description                                                                                |
| --------------- | ---------------------------------- | ------------------------------------------------------------------------------------------ |
| `CheckTime`     | DateTime                           | The time of validation result check.                                                       |
| `CheckTimeUTC`  | DateTime                           | The time of validation result check expressed in UTC format.                               |
| `IsResultValid` | Boolean                            | Indicates whether an error message is present.                                             |
| `IsSpam`        | Boolean                            | Indicates whether a message exceeds the spam threshold as part of SpamAssassin evaluation. |
| `Message`       | String                             | Contains the contents of result message.                                                   |
| `Score`         | Double                             | Contains the score of a SpamAssassin validation call.                                      |
| `Subscriber`    | [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md) object | Identifies a subscriber used in a call.                                                    |
