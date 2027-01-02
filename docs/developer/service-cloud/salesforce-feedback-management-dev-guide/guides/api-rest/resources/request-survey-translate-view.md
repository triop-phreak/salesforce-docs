---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e74591b6dff6e11f7b0e19b1e4437e2746a0a64ff18e7685be5a1d2f356c1f8b
title: Get Translated Value of a Survey Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/api-rest/resources/request-survey-translate-view.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/request-survey-translate-view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c425eeabe5baa56d7e5f3e569cfd70e6529d72e0e5f6e8b70380339c0eec6e
products:
  - Feedback Management
---

# Get Translated Value of a Survey Field

After a survey field is translated into a particular language, you can use this resource to get the translated value of the survey field. This resource is available in REST API version 48.0 and later.

**note:** This URI can only be used for the flow process type `Survey`.

## Syntax

**URI:** `/services/data/vXX.X/localizedvalue/record/developerName/language`

**Formats:** JSON

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

**Request body:** None

**Request parameters**

|Path Parameter|Description|
|--------------|-----------|
|`developerName`|Required. The developer name of the flow field. For example, `Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel`|
|`language`|Required. Language of the translated field. Possible values are `da`, `nl_NL`, `fi`, `fr`, or `de`.|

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

