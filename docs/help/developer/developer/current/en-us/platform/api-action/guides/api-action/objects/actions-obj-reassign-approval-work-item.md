---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 433e2a4e0b6742922187a493981056e23d373de5e3e2da373acf166e0c149992
title: Reassign Approval Work Item Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-reassign-approval-work-item.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-reassign-approval-work-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb4c73074bb46194e7edfbaa6114a49c58b6de3824a63d7fda2e37a6a02ca7a3
products:
  - Salesforce Platform
---

# Reassign Approval Work Item Action

Reassign an approval work item that hasn't been completed. You can also add comments about why the approval admin reassigned the approval work item.

This action also validates if a user has required permissions to reassign an approval work item and update the assignee. Keep these considerations in mind when you use this invocable action.

-   The user must have the Approval Admin user permission.
-   The status of the approval work item must be in `Assigned` status.

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/reassignApprovalWorkItem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`approvalWorkItemId`|string|Required. ID of the approval work item to be reassigned.|
|`assigneeId`|string|Required. ID of the user, group, or queue to reassign the approval work item to.|
|`comments`|string|Comments entered by the approval admin about why they reassigned the approval work item.|

## Outputs

None.

## Example

**POST**

Here's a sample request for the Reassign Approval Work Item action.

```nolang
{
  "inputs": [
    {
      "approvalWorkItemId": "9jRDU00000015C22AI",
      "assigneeId": "005DU000000I3zHYAS",
      "comments": "Needs to be reviewed."
    }
  ]
}
```

Here's a sample response for the Reassign Approval Work Item action.

```nolang
{
  "actionName": "reassignApprovalWorkItem",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": null,
  "sortOrder": -1,
  "version": 1
}
```

