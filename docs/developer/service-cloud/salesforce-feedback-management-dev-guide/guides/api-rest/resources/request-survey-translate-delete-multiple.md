---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3117a8e748fc07205139290cab6e380af3d7987780ce2104a293aaaf9127846b
title: Delete the Translated Value of Multiple Survey Fields in One or More Languages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/api-rest/resources/request-survey-translate-delete-multiple.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/request-survey-translate-delete-multiple.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4fa9ab4e82eac98a505a028099ed9d818989940f7fb3dd29e8ffd5f5e905415
products:
  - Feedback Management
---

# Delete the Translated Value of Multiple Survey Fields in One or More Languages

After survey fields are translated into one or more languages, you can delete the translated values of multiple survey fields. This resource is available in REST API version 48.0 and later.

**note:** This URI can only be used for the flow process type `Survey`.

## Syntax

**URI:** `/services/data/vXX.X/localizedvalue/records/delete`

**Formats:** JSON

**HTTP methods:** POST

**Request body JSON example**

```nolang
[
  {
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "en_US"
  },
  {
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "zh_CN"
  }
]

```

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`developerName`|Required. Developer name of the flow field.|
|`language`|Required. Language into which the flow field was translated.|

