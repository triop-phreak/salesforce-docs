---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49b6e140e050f442ec06770f1cf99ec86d4a2d3302001093b96992b7f65811b8
title: Task Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-task-details.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-task-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3304dbc2403fca083d431e7d24a2927f659e811e98fd90b76928ad0e8cf485b
products:
  - Energy and Utilities
---

# Task Details Response

Review task-level details returned for each milestone, including ownership, status, and target completion dates.

## JSON Example


```nolang
{
  "assignedToId": "005xx0000012AbcAAE",
  "assignedToName": "Alex Doe",
  "completionDate": "2026-08-01T10:30:00.000Z",
  "id": "0vExx0000001AbcCAE",
  "name": "Submit Required Documents",
  "status": "Completed",
  "targetEndDate": "2026-08-01T23:59:59.000Z"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`assignedToId`|String|ID of the user assigned to the milestone task.|Optional|68.0|
|`assignedToName`|String|Name of the user assigned to the milestone task.|Optional|68.0|
|`completionDate`|String|Date and time when the task was completed.|Optional|68.0|
|`id`|String|Unique identifier of the task.|Optional|68.0|
|`name`|String|Display name of the task.|Optional|68.0|
|`status`|String|Current status of the task, for example `Pending` or `Completed`.|Optional|68.0|
|`targetEndDate`|String|Target completion date configured for the task.|Optional|68.0|

