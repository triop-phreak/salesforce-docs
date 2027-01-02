---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 616bd8fcb13671aa1dc315574d896aae379dace29be2a9d1cd79f54843902512
title: Recall Approval Submission Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-recall-approval-submission.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-recall-approval-submission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9bdc59517dd5e5c09b11b9542044bc2d31d8e2e384a4df9140a5048a70a0b5d
products:
  - Salesforce Platform
---

# Recall Approval Submission Action

Recall an approval submission that isn't completed. You can also add comments that the submitter or approval admin made the recall.

This action also validates if a user has required permissions to recall an approval submission. Keep these considerations in mind when you use this invocable action.

-   The user must have the Approval Admin user permission.
-   The user must also be a submitter of this approval submission.
-   The status of the approval submission must be in `In progress` or `Suspended` status.

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/recallApprovalSubmission`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`approvalSubmissionId`|string|Required. ID of the approval submission to be recalled.|
|`comments`|string|Comments entered by the approval admin or approval submitter about why they recalled the approval submission.|

## Outputs

None.

## Example

**POST**

Here's a sample request for the Recall Approval Submission action.

```nolang
{
  "inputs": [
    {
      "approvalSubmissionId": "9iPxx00000001lhEBA",
      "comments": "Recall comments."
    }
  ]
}
```

Here's a sample response for the Recall Approval Submission action.

```nolang
{
  "actionName": "recallApprovalSubmission",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": null,
  "sortOrder": -1,
  "version": 1
}
```

