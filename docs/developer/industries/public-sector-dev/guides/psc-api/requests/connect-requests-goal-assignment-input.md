---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e850267c586908f6af222d0fd3a9f3f93133fac392ab17f2c918d39fdf6c49d
title: Goal Assignment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-goal-assignment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-goal-assignment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 772a3649f1c19e52517e54eae18b4020c914f8e27a8214aa2e45349695b2ba30
products:
  - Public Sector
---

# Goal Assignment Input

Input representation of the assignment of a goal.

## Root XML Tag

`<GoalAssignment>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`associatedBenefit​Assignments`|[Benefit Assignment Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-assignment-input.md)[]|Associated sub benefit assignments.|Required|57.0|
|`associatedSubGoal​Assignments`|[Goal Assignment Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-goal-assignment-input.md)[]|Associated sub goal assignments.|Required|57.0|
|`completionDate`|String|Completion date of the assignment of a goal.|Optional|56.0|
|`completion​Percentage`|Double|Indicates the progress made on the assigned goal in percentage.|Optional|55.0|
|`customFields`|[Custom Field Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-custom-field-input.md)[]|Custom field details of the goal assignment plan.|Optional|56.0|
|`description`|String|Description of a goal assignment.|Optional|56.0|
|`goalAssigneeId`|String|ID of the assignee associated with the goal assignment.|Optional|55.0|
|`goalAssignmentTasks`|[Care Plan Tasks Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-tasks-input.md)|Task details for a goal assignment.|Optional|56.0|
|`goalDefinitionId`|String|ID of the goal definition associated with the goal assignment.|Required|55.0|
|`id`|String|ID of the goal assignment record.|Required|55.0|
|`priority`|String|Priority of the assigned goal.|Optional|55.0|
|`startDate`|String|Start date of the assigned goal.|Optional|55.0|
|`status`|String|Status of the assigned goal.|Optional|55.0|
|`targetCompletion​Date`|String|Date when the assigned goal is expected to be completed.|Optional|55.0|

