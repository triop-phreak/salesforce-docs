---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65935374fe4b844aacbbfd90c55e36ee6a22a1ae1b523668277c548641493801
title: Action Plan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-action-pla.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-action-pla.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 655219875f8a02920eb40e82e2d8bc25470d9e23278ceed4a6d1e0b22ff36b4e
products:
  - Education
---

# Action Plan

Output representation of the action plan information related to individual hold result items.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`allowOverride`|Boolean|Indicates whether overrides are allowed for the object (`true`) or not (`false`).|Big, 64.0|64.0|
|`endDate`|String|End date of the task or project.|Big, 64.0|64.0|
|`id`|String|Unique ID for the object.|Big, 64.0|64.0|
|`name`|String|Name associated with the object.|Big, 64.0|64.0|
|`numberOf​OverdueTasks`|Integer|Number of tasks that are overdue.|Big, 64.0|64.0|
|`numberOfTasks`|Integer|Total number of tasks associated with the object.|Big, 64.0|64.0|
|`startDate`|String|Start date of the task or project.|Big, 64.0|64.0|
|`status`|String|Current status of the object. <br/>Valid values are:<br/><ul><li>`Active`</li><li>`Inactive`</li></ul>|Big, 64.0|64.0|
|`tasks`|[Task](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-tas.md)[]|Task(s) associated with the action plan.|Big, 64.0|64.0|

