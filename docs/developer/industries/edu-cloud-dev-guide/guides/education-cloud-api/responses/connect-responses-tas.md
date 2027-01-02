---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4607b5d32442aff0fd2352661c9b4bfd737b2a74181b0079c27a6bb6b1bd8ada
title: Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-tas.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-tas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bc212a7bd672c48b5c9cd69dbf7d29771beded643a97d6c400e32ef71be803f
products:
  - Education
---

# Task

Output representation of the task information related to individual hold result items.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`completed​DateTime`|String|Date and time when the task was completed|Big, 64.0|64.0|
|`createdDate`|String|Date when the task was created.|Big, 64.0|64.0|
|`description`|String|Detailed description of the task.|Big, 64.0|64.0|
|`dueDate`|String|Date and time by which the task is be completed.|Big, 64.0|64.0|
|`id`|String|Unique ID of the object.|Big, 64.0|64.0|
|`priority`|String|Priority level of the task.<br/>Valid values are:<br/><ul><li>`High`</li><li>`Medium`</li><li>`Low`</li></ul>|Big, 64.0|64.0|
|`relatedTo`|String|Entity or object that this task is related to.|Big, 64.0|64.0|
|`status`|String|Current status of the task. <br/>Valid values are:<br/><ul><li>`Pending`</li><li>`Completed`</li></ul>|Big, 64.0|64.0|
|`subject`|String|Subject or title of the task.|Big, 64.0|64.0|
|`taskParent​Name`|String|Name of the parent task associated with this object.|Big, 64.0|64.0|

