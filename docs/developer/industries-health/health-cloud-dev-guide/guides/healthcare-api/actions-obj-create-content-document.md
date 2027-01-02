---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c959ddb3c78f6789abd89fc5c59c541f63a8eb2faa3ba0b679cb76e75266535
title: Create Content Document Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-create-content-document.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-content-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07398ad30605f3146c737a7042223ac780ac992312f8fc5f6ad9560380d4173e
products:
  - Health
---

# Create Content Document Action

Creates a PDF content document from a title and body, publishes it to the running user's personal library, and returns the ID of the content document.

The body is rendered into a PDF in Courier font and saved as a ContentVersion. The file name is the title with every character other than A–Z, a–z, 0–9, `_`, and `-` replaced by `_`, plus `.pdf`. For example, "Referral summary" becomes `Referral_summary.pdf`. Characters outside the Windows-1252 (WinAnsi) character set, such as emoji or non-Latin scripts, appear as `?` in the PDF.

The document's first publish location is the running user. It isn't linked to a record, and this action has no input for a record ID.

This action is available in Health Cloud.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createContentDocument`

Where `XX.X` is an API version of 66.0 or later.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contentDocumentTitle`|String|Required.<br/>The title of the content document. An empty or whitespace-only value is treated as missing. The saved file name is this title with every character other than A–Z, a–z, 0–9, `_`, and `-` replaced by `_`, plus `.pdf`.|
|`documentBody`|String|Required.<br/>The text rendered into the PDF body in Courier font and saved as a ContentVersion. An empty or whitespace-only value is treated as missing. Characters outside the Windows-1252 (WinAnsi) character set appear as `?` in the PDF.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`contentDocumentId`|String|The ID of the created content document. The document is in the running user's personal library and isn't linked to a record.|

## Example

**POST**

This sample request is for the Create Content Document action. The body is a referral summary that the action renders into a PDF named `Referral_summary.pdf`.


```nolang
{
    "inputs": [
        {
            "contentDocumentTitle": "Referral summary",
            "documentBody": "Referral for follow-up care."
        }
    ]
}
```

This sample response is for a successful call.


```nolang
[
    {
        "actionName": "createContentDocument",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "contentDocumentId": "069xx0000000001AAA"
        }
    }
]
```
