---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c6f38dad2881f729f7180c6ce97849a0a02dced35ed189b9780a410cb86dbdb
title: Assessment Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-task.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 333b9a0caf9524f799a463fc872138efc493c66250385724fca761b131ce2c9e
products:
  - Consumer Goods
---
# Assessment Task

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentTaskDefinitionId`|Links the task to its template, such as the issue type or job list definition. Finds the jobs of a visit and filters issues by type. It is empty for manually added questions.|Yes|
|`AssignedToId`|Identifies the user who is responsible for the task. Filters issues and job lists to the tasks of the user, and is recorded when surveys, attachments, or asset audits are saved.||
|`Description`|Stores the text that describes the issue or task. Appears in the issue overview, supports search, and is saved as the task name for surveys and questions.||
|`EndTime`|Stores the date until which the task is valid. The visit hides expired job lists, questions, and products.||
|`IsRequired`|Indicates whether the user must act on the assessment task.||
|`ParentId`|References the visit that the task belongs to. A visit shows its own tasks and the unattached tasks. Detaching a task clears this link.||
|`SequenceNumber`|Stores the order of the task within a list of tasks.||
|`StartTime`|Stores the date from which the task is valid. The visit hides tasks that are not yet valid on the visit date. The system sets it from the visit date when the task is saved.||
|`Status`|Stores the current phase of the task: not started, in progress, completed, or cancelled. Drives the issue phase selection, open issue counts, the done state of magnetized jobs, and overdue job list detection.|Yes|
|`TaskType`|Stores the kind of task: customer issue, picture audit, asset audit, safety or vehicle check, or regular survey or job list. Keeps issues, audits, and surveys separate across screens.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountableId`|Identifies the owner of the task. Appears on issues, filters issues by owner, and identifies overdue customers.||
|`Comments`|Stores a free-text note on an issue or on an asset audit entry.||
|`InternalOrganizationUnitId`|References the sales organization that the task belongs to. Limits tasks to the sales organization of the sales representative. The system stamps it on new tasks when they are saved.|Yes|
|`PartyReferenceRecordId`|References the customer account that the task is for. Shows and searches the issues and job lists of a customer.||
|`VisitSpecId`|References the Visit Specification that the task applies to. Scopes job lists to the type of visit.||
|`DueDate`|Stores the date when an issue is due. Appears on the issue, sorts customer tasks, and flags overdue or due-today issues on issue cards and counts.||
|`Category`|Stores the classification of a customer issue. Appears on the issue and works as a search filter in the issue overview.||
