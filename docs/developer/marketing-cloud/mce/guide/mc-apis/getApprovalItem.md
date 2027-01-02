---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 247c992a415dd0deb508d8e09282c938e16956558a5daa5fbde678bc174f73e1
title: GET /hub/v1/approvals-v2/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getApprovalItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_approvals/getApprovalItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f7337f7db7913b89f59a758e7737bc9d7dc7300976e1c541abbb6d73ccd9059
products:
  - Marketing Cloud Engagement
---
# GET /hub/v1/approvals-v2/{id}

Retrieves an approval item that belongs to the current user. The response includes details of the approval and workflow item, with the current state and the transitions available for the current user's roles. To retrieve all active approval items, perform a GET request on the /approvals resource.

## URL Parameters

| Name | Type   | Description                              |
| ---- | ------ | ---------------------------------------- |
| `id` | string | Required. The unique ID of the approval. |

## Responses

| Status  | Name                                            | Type   | Description                                                                       |
| ------- | ----------------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| **200** | &nbsp;                                          | &nbsp; | **Response includes details about the approval item.**                            |
| &nbsp;  | approvalItemId                                  | string | The ID of the approval item                                                       |
| &nbsp;  | objectType                                      | string | The object type for the approval item                                             |
| &nbsp;  | objectId                                        | string | The unique ID of the object associated with the approval item                     |
| &nbsp;  | name                                            | string | Name of approval item                                                             |
| &nbsp;  | description                                     | string | Description of the approval item                                                  |
| &nbsp;  | workflowItemId                                  | string | The ID of the workflow item                                                       |
| &nbsp;  | workflowState                                   | string | Workflow state of the approval item                                               |
| &nbsp;  | workflowType                                    | string | Type of workflow                                                                  |
| &nbsp;  | workflowName                                    | string | Name of the workflow                                                              |
| &nbsp;  | deadline                                        | array  | Deadline for the approval item                                                    |
| &nbsp;  | commentCounts                                   | object | The number of comments in the approval item                                       |
| &nbsp;  | commentCounts.open                              | string | Number of comments that are open                                                  |
| &nbsp;  | commentCounts.addressed                         | string | Number of comments that are addressed                                             |
| &nbsp;  | commentCounts.completed                         | string | Number of comments that are completed                                             |
| &nbsp;  | commentCounts.total                             | string | Total number of comments                                                          |
| &nbsp;  | workflowItem                                    | object | Workflow item object                                                              |
| &nbsp;  | workflowItem.workflowItemId                     | string | Workflow item ID                                                                  |
| &nbsp;  | workflowItem.workflowRound                      | string | Workflow round                                                                    |
| &nbsp;  | workflowItem.type                               | string | Workflow type                                                                     |
| &nbsp;  | workflowItem.currentState                       | object | Current state of the workflow                                                     |
| &nbsp;  | workflowItem.currentState.stateId               | string | ID of the current state                                                           |
| &nbsp;  | workflowItem.currentState.stateName             | string | Current state name                                                                |
| &nbsp;  | workflowItem.currentState.isEndState            | string | Specifies whether the workflow item is in the final state                         |
| &nbsp;  | workflowItem.currentState.modifiedDate          | string | The date the workflow item is modified                                            |
| &nbsp;  | workflowItem.availableTransitions               | array  | Collection of available workflow states                                           |
| &nbsp;  | workflowItem.availableTransitions.id            | string | ID of the available workflow state                                                |
| &nbsp;  | workflowItem.availableTransitions.name          | string | Name of the available workflow state                                              |
| &nbsp;  | workflowItem.availableTransitions.isPersistable | string | Defines if the workflow item is persistable                                       |
| &nbsp;  | blocked                                         | string | Defines if emails will be sent out. If blocked = true, then emails won't be sent. |
| &nbsp;  | &nbsp;                                          | &nbsp; | &nbsp;                                                                            |
| **400** | &nbsp;                                          | &nbsp; | **id is a required field**                                                        |
| &nbsp;  | message                                         | string | id is a required field.                                                           |
| &nbsp;  | errorcode                                       | string | Error code for the exception (10002)                                              |
| &nbsp;  | &nbsp;                                          | &nbsp; | &nbsp;                                                                            |
| **404** | &nbsp;                                          | &nbsp; | **No active approval with the given id exists.**                                  |
| &nbsp;  | message                                         | string | No active approval with the given ID exists.                                      |
| &nbsp;  | errorcode                                       | string | Error code for the exception (30003)                                              |
