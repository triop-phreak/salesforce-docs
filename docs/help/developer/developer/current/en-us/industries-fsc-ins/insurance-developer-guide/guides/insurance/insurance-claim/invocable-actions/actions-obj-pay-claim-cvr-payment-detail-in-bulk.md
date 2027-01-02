---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88574d96a0ef2ad16c0b75de5a041daeb617a9fdf78795360318583cd4dfc755
title: Bulk Pay Claim Coverage Payment Details Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-pay-claim-cvr-payment-detail-in-bulk.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-pay-claim-cvr-payment-detail-in-bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74777ec8f1f3760a53f0f5baac5648ff03ff5aa2b876503484b90efa86745620
products:
  - Insurance
---

# Bulk Pay Claim Coverage Payment Details Action

Process payments for Claim Coverage Payment Detail (CCPD) records in bulk.

This action is available in API version 67.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/payClaimCvrPymtDetailsInBulk`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`bulkPayClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex ConnectApi__bulkPayClaimCvrPymtDtlInputRep record that contains the IDs of the claim coverage payment detail records to process the payments for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`bulkPayClaimCvrPymtDtlRep`|Apex-defined|An Apex ConnectApi__bulkPayClaimCvrPymtDtlRep record that contains the details of the asynchronous bulk payment processing job.|

## Example

**POST**

This sample request is for the Bulk Pay Claim Coverage Payment Details action.


```nolang
{
  "inputs": [
    {
      "bulkPayClaimCvrPymtDtlInputRep": {
        "recordIds": {
          "list": [
            "0l2kSG0000000WXl0AM",
            "0l2SG0000000WX20AM"
          ]
        }
      }
    }
  ]
}
```

This sample response is for the Bulk Pay Claim Coverage Payment Details action.


```nolang
{
  "actionName": "payClaimCvrPymtDetailsInBulk",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "requestId": "0X0djiwoed"
  },
  "sortOrder": -1,
  "version": 1
}
```

