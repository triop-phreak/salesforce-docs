---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 197146cfa197080bd0a691a9a2d11905028da0d4c1aa9ab3bdd0802b69bfbd0e
title: Action Plan Template Item Task Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-action-plan-template-item-task-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-action-plan-template-item-task-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4de45060f4a737a5391237e6655ac1aa1778f2ff79683cf7a885ff55cc0afb07
products:
  - Public Sector
---

# Action Plan Template Item Task Input

Input representation for the task assigned to an action plan template item.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assignedTo`|String|ID of the user to whom you want to assign the task.|Optional|57.0|
|`comment`|String|Comments on the task.|Optional|57.0|
|`dueDate`|String|Due date of the task.|Optional|57.0|
|`id`|String|ID of the task record.|Optional|57.0|
|`isRequired`|Boolean|Indicates whether the task is required (`true`) or not (`false`).|Optional|57.0|
|`priority`|String|Priority of the task. Possible values are:<ul><li>`High`</li><li>`Low`</li><li>`Normal`</li></ul>|Required|57.0|
|`status`|String|Status of the task. Possible values are:<ul><li>`Completed`</li><li>`Deferred`</li><li>`In Progress`</li><li>`Not Started`</li><li>`Waiting on someone else`</li></ul>|Optional|57.0|
|`subject`|String|The subject line of the task.|Required|57.0|

