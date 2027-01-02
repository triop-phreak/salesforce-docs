---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f829f34eda540e873e7e5856dfc4fd65ae9bd56ed16000f283fd79c2f5ee179
title: Goal Assignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-goal-assignment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-goal-assignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b997d80d04ee7d2b68c66629272580a40006b72681716bcbda867e39771aa5de
products:
  - Public Sector
---

# Goal Assignment

Output representation of the goal assignment details.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`associatedBenefit​Assignments`|[Benefit Assignment List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-benefit-assignment-list.md)|Associated benefit assignments for the goal assignment.|Small, 57.0|57.0|
|`associatedSubGoal​Assignments`|[Goal Assignment List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-goal-assignment-list.md)|Associated sub goals for the goal assignment.|Small, 57.0|57.0|
|`completionDate`|String|Completion date of the assignment of a goal.|Small, 56.0|56.0|
|`completion​Percentage`|Double|Indicates the progress made on the assigned goal in percentage.|Small, 55.0|55.0|
|`customFields`|[Custom Field Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-custom-field-list.md)[]|Custom field details of the goal assignment plan.|Small, 56.0|56.0|
|`description`|String|Description of a goal assignment.|Small, 56.0|56.0|
|`goalAssigneeId`|String|ID of the assignee associated with the goal assignment.|Small, 55.0|55.0|
|`goalAssignmentTasks`|[Care Plan Tasks Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-tasks.md)|Task details for a goal assignment.|Small, 56.0|56.0|
|`goalDefinitionId`|String|ID of the goal definition associated with the goal assignment record.|Small, 55.0|55.0|
|`goalDefinitionName`|String|Name of the goal definition associated with the goal assignment record.|Small, 55.0|55.0|
|`goalType`|String|Type of goal associated with the goal assignment record.<br/>Valid values are:<br/><ul><li>`Group`</li><li>`Individual`</li></ul>|Small, 55.0|55.0|
|`id`|String|ID of the goal assignment record.|Small, 55.0|55.0|
|`priority`|String|Priority of the assigned goal.|Small, 55.0|55.0|
|`startDate`|String|Start date of the assigned goal.|Small, 55.0|55.0|
|`status`|String|Status of the assigned goal.|Small, 55.0|55.0|
|`targetCompletion​Date`|String|Date when the assigned goal is expected to be completed.|Small, 55.0|55.0|
|`taskJobStatus`|String|Reserved for internal use.|Small, 56.0|56.0|
|`taskJobStatusReason`|String|Reserved for internal use.|Small, 56.0|56.0|

