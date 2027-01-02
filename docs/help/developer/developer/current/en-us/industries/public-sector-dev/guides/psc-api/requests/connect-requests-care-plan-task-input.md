---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c33923540a705a06d626768759421ec9c2f299ec6074480afb2dd1d7a399e65
title: Care Plan Task Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-care-plan-task-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-task-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e92b0cfa22dd46c5423f1fd2aeba21e0e2a786606ff441c2f079149a05f203
products:
  - Public Sector
---

# Care Plan Task Input

Input representation for the task assigned to the care plan.

## Root XML Tag

`<CarePlanTask>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assignedTo`|String|ID of the user to whom the task is assigned.|Optional|56.0|
|`comment`|String|Comments made on the care plan task.|Optional|56.0|
|`dueDate`|String|Due date of the task assigned to the care plan.|Optional|56.0|
|`id`|String|ID of the task record assigned to the care plan.|Optional|56.0|
|`isRequired`|Boolean|Indicates whether the task field is required (`true`) or not (`false`).|Required|57.0|
|`priority`|String|Priority of the task assigned to the care plan.|Optional|56.0|
|`status`|String|Status of the task assigned to the care plan, such as In Progress or Completed.<br/>The status comes from the `Status` field of the [Task](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) object.|Optional|56.0|
|`subject`|String|Subject of the care plan task.|Optional|56.0|
|`taskDefinitionId`|String|ID of the task definition assigned to the care plan.|Optional|57.0|
|`taskId`|String|Task record ID associated with the care plan.|Optional|57.0|

