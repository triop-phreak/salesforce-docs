---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa2ad741430a3ad49baf79370247bca8fd438668de49e7d435ad7b20b62040c9
title: Get the Translated Values of Multiple Survey Fields in One or More Languages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/api-rest/resources/request-survey-translate-view-multiple.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/request-survey-translate-view-multiple.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9a87ccb2560590bc4740a2acf26ae7901a2073d9eb67ec76262245d6a0d52bb
products:
  - Feedback Management
---

# Get the Translated Values of Multiple Survey Fields in One or More Languages

After survey fields are translated into one or more languages, you can view the translated values of multiple survey fields in the translated languages. This resource is available in REST API versions 48.0 and later.

**note:** This URI can only be used for the flow process type `Survey`.

## Syntax

**URI:** `/services/data/vXX.X/localizedvalue/records/get`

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

**Response parameters**

|Parameter|Description|
|---------|-----------|
|`createdBy`|ID of the user who translated the flow field.|
|`createdDate`|Date and time the flow field was translated.|
|`developerName`|Developer name of the flow field.|
|`language`|Language into which the flow field was translated.|
|`value`|Translated value of the flow field.|
|`isOutofDate`|Indicates if the flow field is out of date.|

## Example

```nolang
[
  {
    "createdBy": "005xxx",
    "createdDate": "2018-09-14T00:10:30Z",
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "en_US",
    "value": "China",
    "isOutOfDate": true
  },
  {
    "createdBy": "005xxx",
    "createdDate": "2018-09-14T00:10:30Z",
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "zh_CN",
    "value": "中國",
    "isOutOfDate": true
  }
]

```

