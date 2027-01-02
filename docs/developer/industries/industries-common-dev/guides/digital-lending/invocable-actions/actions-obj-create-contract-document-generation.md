---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e07b5ec613942ff3148c9dc6b67863baa61b2aeb1258cc7fe0be841938213e40
title: Create Contract Document Generation Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/invocable-actions/actions-obj-create-contract-document-generation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-create-contract-document-generation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 641acee2de14eec1308ee6b7ea5206f2cd1cc898496198dbbf38b935ce66f1d5
products:
  - Industry Solutions
---

# Create Contract Document Generation Action

Create a contract for a specified record.

This action is available in API version 61.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/createClmContract`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                      | Type    | Description                                                                                                        |
| -------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------ |
| `contractRecordType`       | String  | Required<br>API name of the contract record type                                                                   |
| `documentTemplateName`     | String  | Required<br>Name of the document template to use when creating the contract                                        |
| `sourceRecordId`           | ID      | Required<br>ID of the record to use to populate the fields on the contract                                         |
| `isCreateContractDocument` | Boolean | Required<br>Indicates whether to create a contract document in addition to the contract (`true`) or not (`false`). |

## Output

| Output       | Type   | Description                                                      |
| ------------ | ------ | ---------------------------------------------------------------- |
| `contractId` | String | Collection that contains the ID of the contract that was created |

## Usage

- Sample Input

  - : This sample request is for the Create Contract Document Generation action.

    

    ```nolang
    {
      "sourceRecordId": "13ZSB0000000OYxxAM",
      "contractRecordType": "ContractLifecycleManagement",
      "documentTemplateName": "SAMPLE_LoanApprovalTemplate",
      "isCreateContractDocument": true
    }
    ```

- Sample Output

  - : This sample response is for the Create Contract Document Generation action.

    

    ```nolang
    {
      "contractId": [
        "800SB00000KLbHxxA1"
      ]
    }
    ```
