---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 772610f7a47464f9aa5e19dcf21bceac0a8b185f84818458559eb4ed84ac1ac8
title: Cancel Approval Submission Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/invocable-actions/actions-obj-cancel-approval-submission.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-cancel-approval-submission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 543ff99e4aa7e4038d52901509d7ba929d9c6f3b894c266a2e0ba97a453d95b7
products:
  - Revenue Cloud
---

# Cancel Approval Submission Action

Cancels an approval submission and all child approval work items that haven't been completed. You can also add comments about why the approval admin made the cancellation.

This action also validates if a user has required permissions to cancel an approval submission. Keep these considerations in mind when you use this invocable action.

-   The user must have the Approval Admin user permission.
-   The status of the approval submission must be in `In progress` or `Suspended` status.

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/cancelApprovalSubmission`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`approvalSubmissionId`|string|Required. ID of the Approval Submission to be canceled.|
|`comments`|string|Comments entered by the approval admin about why they canceled the Approval Submission.|

## Outputs

None.

## Example

**POST**

Here's a sample request for the Cancel Approval Submission action.


```nolang
{
  "inputs": [
    {
      "approvalSubmissionId": "9iPxx00000001lhEBA",
      "comments": "Cancellation comments."
    }
  ]
}
```

Here's a sample response for the Cancel Approval Submission action.


```nolang
{
  "actionName": "cancelApprovalSubmission",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": null,
  "sortOrder": -1,
  "version": 1
}
```

