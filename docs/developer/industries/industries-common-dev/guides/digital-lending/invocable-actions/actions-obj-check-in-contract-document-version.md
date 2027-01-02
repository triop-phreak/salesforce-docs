---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 238f5745d3d9fa8d843000df7b1e7c0ad74d42fad77131e0bd89f0865d88c995
title: Check-In Contract Document Version Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/invocable-actions/actions-obj-check-in-contract-document-version.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-check-in-contract-document-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f0e52c4170f1d8619e5a8bcc5fd497f1414e101f5d39c2f248a47b8b4b8d44
products:
  - Industry Solutions
---

# Check-In Contract Document Version Action

Check-in a contract document version.

This action is available in API version 61.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/checkInContractDocumentVersion`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                       | Type    | Description                                                                                                                   |
| --------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `contractDocumentVersionId` | ID      | Required<br>ID of the contract document version to check in.                                                                  |
| `isSaveWhenActionCompletes` | Boolean | Required<br>Indicates whether to save the changes when the action completes (`true`) instead of when the flow ends (`false`). |

## Output

| Output                               | Type   | Description                                              |
| ------------------------------------ | ------ | -------------------------------------------------------- |
| `checkedInContractDocumentVersionId` | String | ID of the contract document version that was checked in. |

## Usage

- Sample Input

  - : This sample request is for the Check-in Contract Document Version action.

    

    ```nolang

    {
       "contractDocumentVersionId": "0qtSG0000003qrxxAA",
       "isSaveWhenActionCompletes": true
    }
    ```

- Sample Output

  - : This sample response is for the Check-in Contract Document Version action.

    

    ```nolang
    {
      "checkedInContractDocumentVersionId": "0qtSG0000003qrxxAA"
    }

    ```
