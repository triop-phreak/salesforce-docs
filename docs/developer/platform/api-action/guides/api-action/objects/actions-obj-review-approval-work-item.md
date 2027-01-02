---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4a5e5c75a872062187b7366290a9923a09d2f8d15b5e5c179eef6edb70af896
title: Review Approval Work Item Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-review-approval-work-item.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-review-approval-work-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 395316594e66e87ebef52cd2e09b01313e8a690b5991c7f89c67177848c3abce
products:
  - Salesforce Platform
---

# Review Approval Work Item Action

Update an approval work item status with the assignee or reviewer's decision and any comments that the assignee or reviewer added.

Keep these considerations in mind when you use this invocable action.

-   The user must be an assignee of the approval work item or be a member of a group or queue if the approval work item is assigned to the group or queue. Additionally, a user has access to Approval Submissions if they're a delegate of the assignee or has a role higher than the assignee.
-   The status of the approval work item must be in `Assigned` status.
-   The user can also use this action if inherited access to group or queue membership, nested group membership, roles hierarchy, or delegates is available. See [Public Group Considerations](https://help.salesforce.com/s/articleView?id=platform.user_groups_considerations.htm).

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/reviewApprovalWorkItem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`approvalDecision`|string|Required. Action that the assigned approver made for the approval work item. Valid values: `approve` or `reject`.|
|`approvalWorkItemId`|string|Required. ID of the approval work item to be reviewed by the assigned approver.|
|`channelType`|picklist|Type of channel where the request to review the approval work item originated. Valid values: `InvocableAction`, `Slack`, or `ApprovalRecord`. The default value is `InvocableAction`. Available in API version 65.0 and later.|
|`comments`|string|Approval comments for the decision.|

## Outputs

None.

## Example

**POST**

Here's a sample request for the Review Approval Work Item action.

```nolang
{
  "inputs": [
    {
      "approvalWorkItemId": "9jRxx00000001lhEAA",
      "approvalDecision": "Approve",
      "channelType": "InvocableAction",
      "comments": "Looks good."
    }
  ]
}
```

Here's a sample response for the Review Approval Work Item action.

```nolang
{
  "actionName": "reviewApprovalWorkItem",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": null,
  "sortOrder": -1,
  "version": 1
}
```

