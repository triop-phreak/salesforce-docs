---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c73fe120bd0ec021e37c0de860b440c11b1f1495324753ec6ed8a89d84be28
title: Initiate Rollback on Last Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-initiate-rollback-last-action.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-initiate-rollback-last-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b7616d8bdb07007a62518d9f06ba806adfba6e0c2274ba8f839cdfb89436d02
products:
  - Revenue Cloud
---

# Initiate Rollback on Last Action

Initiate the reversal of the last action on an asset to rectify any transactional errors or to meet changing business requirements.

Use this action to revert the last amendment or renewal on a particular asset, restoring the asset to its previous state. This action creates a quote or an order based on the specified output type. Use the created reversal quote to verify the reversal and convert the quote into an order.

Keep these considerations in mind when you use this action.

-   You can roll back only future dated transactions.
-   Rollback action isn't supported for legacy assets.
-   The rollback operation is supported for amendment and renewal only.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/initiateRollBackLastAction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`assetIds`|string|Required. List of asset IDs to include in the last action rollback.|
|`outputType`|string|Required. The type of record to create for reversal. Valid values are `Quote`—Creates a reversal quote or `Order`—Creates a reversal order.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recordId`|id|The ID of the created quote or order.|

## Example

**POST**

This example shows a sample request that initiates the rollback action on an asset and converts it into a quote.


```nolang
{
  "inputs": [
    {
      "assetIds": [
        "02iDU0000006UisYAE"
      ],
      "outputType": "Quote"
    }
  ]
}
```

This example shows a sample successful response.


```nolang
{
  "actionName": "initiateRollBackLastAction",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "recordId": "0Q0xx0000004NsSCAU"
  },
  "version": 1
}
```

