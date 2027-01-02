---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 090650b7acb5cdc6c9532527ee7e7d5a1c005e362c9c29aca92cefbe7eaad080
title: Generate Email Summary PDF Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/invocable-actions/actions-obj-generate-email-summary-pdf.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/actions-obj-generate-email-summary-pdf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3546e2a0ca3423d0f22479cb7ff3845c765014b20896f1a37168a5803cb8a8f0
products:
  - Media
---

# Generate Email Summary PDF Action

Generate a PDF summary of an incoming email message and attach it to a request for proposal record.

This action is available in API version 67.0 and later.

## Special Access Rules

To access this action, ensure that you have the Media Cloud Base user permission set enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/generateEmailSummaryPdf`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`caseId`|string|Required.<br/> The ID of the parent case record associated with the email message.|
|`requestForProposalId`|string|Required.<br/> The ID of the Request for Proposal record where the PDF summary is attached.|
|`emailMessageId`|string|Required.<br/> The ID of the email message used to generate the PDF summary.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the PDF was generated and attached successfully.|
|`errorMessage`|string|The error details returned if the operation failed.|

## Example

- POST

    - : This sample request is for the Generate Email Summary PDF action.

      
      ```nolang
      {
        "inputs": [
          {
            "caseId": "500xx0000004CjrAAE",
            "requestForProposalId": "a0xxx0000004CjrAAE",
            "emailMessageId": "02sxx0000004CjrAAE"
          }
        ]
      }
      ```

      This sample response is for the Generate Email Summary PDF action.

      
      ```nolang
      [
        {
          "actionName": "generateEmailSummaryPdf",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isSuccess": true,
            "errorMessage": null
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

