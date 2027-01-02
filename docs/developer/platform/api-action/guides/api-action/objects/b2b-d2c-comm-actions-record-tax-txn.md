---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 004c640ef57ddbe1965602c21cbd3799a80718546eebee7b82530e7fbe340938
title: Record Tax Transaction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/b2b-d2c-comm-actions-record-tax-txn.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/b2b-d2c-comm-actions-record-tax-txn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 246b852702931c4838ceea4bab6c13183aa6fb7154d1eb94f504bacb14cd3e6b
products:
  - Salesforce Platform
---

# Record Tax Transaction Action

Records tax transactions from an order summary to an external system such as Stripe.

This action is available in API version 62.0 and later with these licenses:

-   B2B Commerce, or D2C Commerce
-   Salesforce Order Management

Only store administrators can access this action.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/recordTaxTransaction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`orderSummaryId`|string|Required. The ID of the order summary to record tax transaction for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`taxTransactionResult`|Apex-defined|An `commercestoretax__TaxTransactionResult` record that contains details about the tax transactions recorded.|

## Example

**Sample Request**

```nolang
{
   "inputs": [
      {
         "orderSummaryId": "1Osxx0000004CVcCAM"
      }
   ]
}
```

**Sample Response**

```nolang
[
  {
    "actionName": "RECORD_TAX_TRANSACTION",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outputValues": {
      "taxTransactionResult": {
        "success": true,
        "resultItems": [
          {
            "transactionReferenceNumber": "tax_1PcknrITDqIkouLURfR4pNAM",
            "success": true,
            "orderItemSummaryId": "10uxx0000004EicAAE",
            "errorMessage": null,
            "calculationReferenceNumber": null
          },
          {
            "transactionReferenceNumber": "tax_1PcknrITDqIkouLURfR4pNAM",
            "success": true,
            "oderItemSummaryId": "10uxx0000004EibAAE",
            "errorMessage": null,
            "calculationReferenceNumber": null
          }
        ],
        "orderSummaryId": "1Osxx0000004CVc",
        "errorMessage": null
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

