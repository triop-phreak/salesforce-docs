---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67a13a007ef85ebd86a1fe38a5beae9d5e287bee8e2fc0474acab1c27a474df0
title: Add or Update the Translated Value of Multiple Survey Fields in One or More Languages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/api-rest/resources/request-survey-translate-add-change-multiple.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/request-survey-translate-add-change-multiple.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3fef383ea6f7dbdb86615d68dcb39ece4a4068b7ec6c618697e63e1c7802071
products:
  - Feedback Management
---

# Add or Update the Translated Value of Multiple Survey Fields in One or More Languages

If one or more survey fields can be translated or are already translated, you can add or update the translated values of the survey fields in the languages into which survey fields can be translated. This resource is available in REST API version 48.0 and later.

**note:** This URI can only be used for the flow process type `Survey`.

## Syntax

**URI:** `/services/data/vXX.X/localizedvalue/records/upsert`

**Formats:** JSON

**HTTP methods:** POST

**Request body JSON example**

```nolang
[
  {
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "en_US",
    "value": "China"
  },
  {
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "zh_CN",
    "value": "中國"
  }
]

```

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`developerName`|Required. Developer name of the flow field.|
|`language`|Required. Language into which the flow field is translated.|
|`value`|Required. New or updated value of the flow field.|

**Response parameters**

|Parameter|Description|
|---------|-----------|
|`createdBy`|ID of the user who translated the flow field.|
|`createdDate`|Date and time the flow field was translated.|
|`developerName`|Developer name of the flow field.|
|`language`|Language into which the flow field was translated.|
|`value`|Updated value of the flow field.|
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
    "isOutOfDate": false
  },
  {
    "createdBy": "005xxx",
    "createdDate": "2018-09-14T00:10:30Z",
    "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
    "language": "zh_CN",
    "value": "中國",
    "isOutOfDate": false
  }
]

```

