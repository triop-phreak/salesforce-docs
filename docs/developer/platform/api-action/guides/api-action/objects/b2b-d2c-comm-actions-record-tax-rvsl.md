---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab7d29421e70cb3c11421f271c3fa5409049531f7a47971de1e20d85ef992260
title: Record Tax Reversal Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/b2b-d2c-comm-actions-record-tax-rvsl.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/b2b-d2c-comm-actions-record-tax-rvsl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5036d25f70606df7196b128a22a7db86d35eecdaada033c8b398d04d4203c391
products:
  - Salesforce Platform
---

# Record Tax Reversal Action

Reverses the recorded tax transactions in an external system, such as Stripe, after an order is returned or canceled.

This action is available in API version 62.0 and later for users with these licenses:

-   B2B Commerce, or D2C Commerce
-   Salesforce Order Management

Only store administrators can access this action.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/recordTaxReversal`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`taxReversalInfos`|Apex-defined|Required. A list of Apex `commercestoretax__TaxReversalInfo` records containing details about the tax transactions for the order that was returned or canceled.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`taxReversalResult`|Apex-defined|An Apex `commercestoretax__TaxReversalResult` record containing details about each tax transaction in the reversal request. The details include whether each reversal was successful and, if not, any error messages returned.|

## Example

**Sample Request**

```nolang
{
   "inputs": [
      {
         "taxReversalInfos": {
            "taxReversalInfoList": [
               {
                  "orderItemSummaryId": "10uxx0000004EdmAAE",
                  "quantity": 1,
                  "amount": -10,
                  "taxAmount": 1.0
               }
            ]
         }
      }
   ]
}
```

**Sample Response**

```nolang
[
   {
      "actionName": "RECORD_TAX_REVERSAL",
      "errors": null,
      "invocationId": null,
      "isSuccess": true,
      "outputValues": {
         "taxReversalResult": {
            "success": true,
            "resultItems": [
               {
                  "transactionReferenceNumber": "tax_1PcknrITDqIkouLURfR4pNAM",
                  "success": true,
                  "orderItemSummaryId": "10uxx0000004EicAAE",
                  "lineItemReference": tax_li_QZM99en1lXKf9s,
                  "errorMessage": null
               }
            ],
            "errorMessage": null
         }
      },
      "sortOrder": -1,
      "version": 1
   }
]
```

