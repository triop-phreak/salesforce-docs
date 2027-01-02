---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4e4da5f29407b5df7f6255fa6e6d0c3149f711a9f4980c019cfef02c9031ba9
title: Care Plan Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-care-plan-task.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-task.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9461c9e02c06ef699cb0248ef8874edf8cbaa8927f458cfd61ee352bede4a06
products:
  - Public Sector
---

# Care Plan Task

Output representation for a care plan task.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assignedTo`|String|ID of the user who is assigned the task.|Small, 56.0|56.0|
|`comment`|String|Comments made on the care plan task.|Small, 56.0|56.0|
|`dependentTasks`|[Care Plan Task List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-task-list.md)|Details of the dependent tasks.|Small, 57.0|57.0|
|`displayOrder`|Integer|The order in which the dependent tasks are displayed.|Small, 57.0|57.0|
|`dueDate`|String|Due date of the task assigned to the care plan.|Small, 56.0|56.0|
|`id`|String|ID of the task record assigned to the care plan.|Small, 56.0|56.0|
|`isRequired`|Boolean|Indicates whether the task record is required (`true`) or not (`false`).|Small, 57.0|57.0|
|`priority`|String|Priority of the task assigned to the care plan.|Small, 56.0|56.0|
|`relatedTo`|String|Name of the user to whom the care plan is related.|Small, 56.0|56.0|
|`status`|String|Status of the task assigned to the care plan, such as In Progress or Completed.<br/>The status comes from the `Status` field of the [Task](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) object.|Small, 56.0|56.0|
|`subject`|String|Subject of the task assigned to the care plan.|Small, 56.0|56.0|

