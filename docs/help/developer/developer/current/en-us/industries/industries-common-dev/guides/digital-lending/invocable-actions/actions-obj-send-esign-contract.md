---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7fbdaa9a3c5d365c1b5c59171c403ce52eebc3c1cb443d8eafc357218108fa4
title: Send e-Sign Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/invocable-actions/actions-obj-send-esign-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-send-esign-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d11d4c5746f6efe4797af78a6d9d3cca0cbde4d48c7b5e9ad0727ab12219dcee
products:
  - Industry Solutions
---

# Send e-Sign Contract Action

Send a contract to specified recipients for e-signature.

This action is available in API version 61.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/sendContractForESignature`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                        | Type   | Description                                                                                                             |
| ---------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------- |
| `contractId`                 | String | Required.<br>ID of the contract to be sent to the recipients for e-signature.                                           |
| `emailTemplateName`          | String | Required.<br>Developer name of the email template to send to the recipients.                                            |
| `eSignatureVendorName`       | String | Required.<br>Name of the vendor providing the e-signature service.                                                      |
| `getDocumentsApexClassName`  | String | API name of the customer-created Apex class used to get a collection of Apex document records to send for e-signature.  |
| `getRecipientsApexClassName` | String | API name of the customer-created Apex class used to get a collection of Apex recipient records to send for e-signature. |

## Output

| Output           | Type   | Description                                         |
| ---------------- | ------ | --------------------------------------------------- |
| `sentContractId` | String | ID of the contract that was sent to the recipients. |

## Usage

- Sample Input

  - : This sample request is for the Send e-Sign Contract action.

    

    ```nolang
    {
      "contractId": "800SG00000HtyxxYAB",
      "eSignatureVendorName": "SampleVendor",
      "emailTemplateName": "SampleVendorEmailTemplate",
      "getDocumentsApexClassName": "GetEsignDocuments",
      "getRecipientsApexClassName": "GetEsignRecipients"
    }
    ```

- Sample Output

  - : This sample response is for the Send e-Sign Contract action.

    

    ```nolang
    {
      "sentContractId": "800SG00000Hty4zYAB"
    }
    ```
