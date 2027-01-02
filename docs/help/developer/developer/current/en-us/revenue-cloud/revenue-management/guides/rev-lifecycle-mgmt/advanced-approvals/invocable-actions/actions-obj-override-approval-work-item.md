---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2c7531722a900e4fa01ccd1732bb9c617a620bfd9284580eac2ddb6f8c0c1e2
title: Override Approval Work Item Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/invocable-actions/actions-obj-override-approval-work-item.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-override-approval-work-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c67280a28a7501b7a7953f4ea398721525451b6e688cf447d24a241acd68cc7f
products:
  - Revenue Cloud
---

# Override Approval Work Item Action

Update an approval work item status with the approval admin decision and any comments that the approval admin added.

This action also validates if a user has required permissions to override an approval work item and update its status. Keep these considerations in mind when you use this invocable action.

-   The user must have the Approval Admin user permission.
-   This action enables approval admins to interject the approval decision for any assignee.
-   The status of the approval work item must be in `Assigned` status.

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/overrideApprovalWorkItem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`approvalDecision`|string|Required. Action that the overriding approval admin made for the unreviewed approval work item. Valid values are `approve` or `reject`.|
|`approvalWorkItemId`|string|Required. ID of the unreviewed approval work item to be reviewed by an approval admin.|
|`channelType`|picklist|Type of channel where the request to review the approval work item originated. Valid values are `InvocableAction`, `Slack`, or `ApprovalRecord`. The default value is `InvocableAction`. Available in API version 65.0 and later.|
|`comments`|string|Comments entered by the approval admin about their decision to approve or reject an unreviewed approval work item.|

## Outputs

None.

## Example

**POST**

Here's a sample request for the Override Approval Work Item action.


```nolang
{
  "inputs": [
    {
      "approvalWorkItemId": "9jRxx00000001lhEAA",
      "approvalDecision": "Reject",
      "channelType": "InvocableAction",
      "comments": "Needs to be reviewed."
    }
  ]
}
```

Here's a sample response for the Override Approval Work Item action.


```nolang
{
  "actionName": "overrideApprovalWorkItem",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": null,
  "sortOrder": -1,
  "version": 1
}
```

