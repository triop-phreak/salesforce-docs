---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04a8c3b50898c3e3367d209b44bf18e194d8a8cb334a2fe63efaa1532c5cbbb8
title: Milestone Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-milestone-details.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-milestone-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22f2b75cb3ef5f424fe23ed6e0ff1991112a75db0f0dacd3cf8730f91786cd5e
products:
  - Energy and Utilities
---

# Milestone Details Response

Inspect milestone-level status and ownership details, including nested tasks associated with each milestone.

## JSON Example


```nolang
{
  "assignedToId": "005xx0000012AbcAAE",
  "assignedToName": "Alex Doe",
  "completionDate": "2026-08-10T17:25:00.000Z",
  "id": "0mIxx0000008AbcCAE",
  "name": "Application Review",
  "slaDueInMinutes": 120,
  "slaMinutes": 1440,
  "status": "In Progress",
  "targetEndDate": "2026-08-11T23:59:59.000Z",
  "tasks": [
    {
      "id": "0vExx0000001AbcCAE",
      "name": "Submit Required Documents",
      "status": "Completed"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`assignedToId`|String|ID of the user assigned to the milestone.|Optional|68.0|
|`assignedToName`|String|Name of the user assigned to the milestone.|Optional|68.0|
|`completionDate`|String|Date and time when the milestone was completed.|Optional|68.0|
|`id`|String|Unique identifier of the milestone.|Optional|68.0|
|`name`|String|Display name of the milestone.|Optional|68.0|
|`slaDueInMinutes`|Integer|Remaining SLA time, in minutes, before the milestone is due.|Optional|68.0|
|`slaMinutes`|Integer|Total SLA duration, in minutes, configured for the milestone.|Optional|68.0|
|`status`|String|Current milestone status, such as `In Progress` or `Completed`.|Optional|68.0|
|`targetEndDate`|String|Target completion date configured for the milestone.|Optional|68.0|
|`tasks`|[Task Details Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-task-details.md)[]|List of tasks associated with the milestone.|Optional|68.0|

