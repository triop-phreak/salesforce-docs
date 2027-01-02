---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5930c365365e803b65bff79b20f20a1da040b5f1fd942df26226fe479acfce84
title: Void Posted Credit Memo Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-void-posted-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-void-posted-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb6629de5e3dd49b018f4c1d5cd0e8d8274a27e9a8ff32932fd667c1ae8f37a7
products:
  - Revenue Cloud
---

# Void Posted Credit Memo Action

Invoke the Void Posted Credit Memo API by providing a credit memo ID.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/voidPostedCreditMemo`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`creditMemoId`|string|Required. ID of the credit memo record in posted status to be voided.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`debitMemoId`|string|ID of the created debit memo record.|
|`statusUrl`|string|URL to use to check the status of the request.|

## Example

**POST**

Here's a sample request for the Void Posted Credit Memo action.


```nolang
{
  "inputs": [
    {
      "creditMemoId": "50gSG0000001y5NYAQ"
    }
  ]
}
```

Here's a sample response for the Void Posted Credit Memo action.


```nolang
[
  {
    "actionName": "voidPostedCreditMemo",
    "errors": [],
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "debitMemoId": "4DmSG000001YcIP0A0",
      "statusUrl": "/services/data/v68.0/sobjects/AsyncOperationTracker/16PSG000001qlyL2AQ"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

