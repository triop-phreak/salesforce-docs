---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1271f3aa2c473769e8814bbd64efb5d14bc2d7905827bd427c69d50d74913ac5
title: Add or Change the Translation of a Survey Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/api-rest/resources/request-survey-translate-add-change.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/request-survey-translate-add-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f679103524d7703743e386275493f4d6c7b7ed36fa5405c8731409251c9b75ab
products:
  - Feedback Management
---

# Add or Change the Translation of a Survey Field

If a survey field can be translated or is already translated into a particular language, you can add or change the translated value of the survey field. This resource is available in REST API version 48.0 and later.

**note:** This URI can only be used for the flow process type `Survey`.

## Syntax

**URI:** `/services/data/vXX.X/localizedvalue/record/developerName/language`

**Formats:** JSON

**HTTP methods:** POST

**Authentication:** `Authorization: Bearer token`

**Request body JSON example**

```nolang

{
"value": "China"
}

```

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`developerName`|Optional. Developer name of the flow field.|
|`language`|Optional Translated language of the flow field.|
|`value`|Required. Translated value of the flow field.|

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

{
  "createdBy": "005xxx",
  "createdDate": "2018-09-14T00:10:30Z",
  "developerName": "Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel",
  "language": "zh_CN",
  "value": "中國",
  "isOutOfDate": true
}

```

