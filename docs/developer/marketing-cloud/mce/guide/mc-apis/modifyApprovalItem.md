---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7de6b30e7f8c15505e0e345e570e161af0aa854bf94f8738a15c318051580e92
title: PATCH /hub/v1/approvals-v2/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/modifyApprovalItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_approvals/modifyApprovalItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31e3f2e3840d65576868a72ffc14348839a8972bb74d0d7b310bddab45587976
products:
  - Marketing Cloud Engagement
---
# PATCH /hub/v1/approvals-v2/{id}

Modifies the name, description, and deadline of an existing approval item. The response contains details of the approval and workflow items, including the current state and available transitions based on the current user’s roles.

## URL Parameters

| Name | Type   | Description                                      |
| ---- | ------ | ------------------------------------------------ |
| `id` | string | Required. The ID of the workflow item to update. |

## JSON Parameters

| Name          | Type   | Description                                                                                                                                                                                                                                           |
| ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | string | Required. Name of the approval item                                                                                                                                                                                                                   |
| `description` | string | Required. Description for approval item                                                                                                                                                                                                               |
| `hasDeadline` | string | Required. Indicates if the approval item has a deadline                                                                                                                                                                                               |
| `Deadline`    | string | Required. The deadline for the approval item. If the value of `hasDeadline` is `true`, the API expects deadline to include a time offset, for example, ‘2016-05-01T14:18:12.430’. If the value of `hasDeadline` is `false`, set this value to `NULL`. |

## Responses

| Status                      | Name                                            | Type   | Description                                                                       |
| --------------------------- | ----------------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| **200**                     | &nbsp;                                          | &nbsp; | **200 OK.**                                                                       |
| &nbsp;                      | approvalItemId                                  | string | The ID of the approval item                                                       |
| &nbsp;                      | objectType                                      | string | The object type of the approval item                                              |
| &nbsp;                      | objectId                                        | string | The unique ID of the object associated with the approval item                     |
| &nbsp;                      | name                                            | string | The name of the approval item                                                     |
| &nbsp;                      | description                                     | string | A description of the approval item                                                |
| &nbsp;                      | workflowItemId                                  | string | The ID of the workflow item                                                       |
| &nbsp;                      | workflowState                                   | string | Workflow state of the approval item                                               |
| &nbsp;                      | workflowType                                    | string | Type of workflow                                                                  |
| &nbsp;                      | workflowName                                    | string | Name of the workflow                                                              |
| &nbsp;                      | deadline                                        | array  | Deadline for the approval item                                                    |
| &nbsp;                      | commentCounts.open                              | string | Number of comments that are open                                                  |
| &nbsp;                      | commentCounts.addressed                         | string | Number of comments that are addressed                                             |
| &nbsp;                      | commentCounts.completed                         | string | Number of comments that are completed                                             |
| &nbsp;                      | commentCounts.total                             | string | Total number of comments                                                          |
| &nbsp;                      | workflowItem.workflowItemId                     | string | The ID of the workflow item                                                       |
| &nbsp;                      | workflowItem.workflowRound                      | string | Workflow round                                                                    |
| &nbsp;                      | workflowItem.type                               | string | Workflow type                                                                     |
| &nbsp;                      | workflowItem.currentState                       | object | Current state of the workflow                                                     |
| &nbsp;                      | workflowItem.currentState.stateId               | string | The ID of the current state of the workflow                                       |
| &nbsp;                      | workflowItem.currentState.stateName             | string | Current state name                                                                |
| &nbsp;                      | workflowItem.currentState.isEndState            | string | Indicates whether the workflow item is in the final state                         |
| &nbsp;                      | workflowItem.currentState.modifiedDate          | string | The date the workflow item is modified                                            |
| &nbsp;                      | workflowItem.availableTransitions               | array  | Collection of available workflow states                                           |
| &nbsp;                      | workflowItem.availableTransitions.id            | string | The ID of the available workflow state                                            |
| &nbsp;                      | workflowItem.availableTransitions.name          | string | Name of the available workflow state                                              |
| &nbsp;                      | workflowItem.availableTransitions.isPersistable | string | Defines if the workflow item is persistable                                       |
| &nbsp;                      | blocked                                         | string | Defines if emails will be sent out. If blocked = true, then emails won't be sent. |
| &nbsp;                      | &nbsp;                                          | &nbsp; | &nbsp;                                                                            |
| **404**                     | &nbsp;                                          | &nbsp; | **No active approval with the given id exists.**                                  |
| &nbsp;                      | message                                         | string | No active approval exists that contains the specified ID.                         |
| &nbsp;                      | errorcode                                       | string | Error code for the exception (30003)                                              |
| &nbsp;                      | &nbsp;                                          | &nbsp; | &nbsp;                                                                            |
| **400_IdRequired**          | &nbsp;                                          | &nbsp; | **Id is required.**                                                               |
| &nbsp;                      | message                                         | string | ID is a required field.                                                           |
| &nbsp;                      | errorcode                                       | string | Error code for the exception (10002)                                              |
| &nbsp;                      | &nbsp;                                          | &nbsp; | &nbsp;                                                                            |
| **400_HasDeadlineRequired** | &nbsp;                                          | &nbsp; | **HasDeadline is required.**                                                      |
| &nbsp;                      | message                                         | string | HasDeadline is required.                                                          |
| &nbsp;                      | errorcode                                       | string | Error code for the exception (10002)                                              |
| &nbsp;                      | &nbsp;                                          | &nbsp; | &nbsp;                                                                            |
| **400_DeadlineRequired**    | &nbsp;                                          | &nbsp; | **Deadline is required.**                                                         |
| &nbsp;                      | message                                         | string | Deadline is required.                                                             |
| &nbsp;                      | errorcode                                       | string | Error code for the exception (10002)                                              |
