---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c329b5d671ad47f5bf1bb980162d4daff7c9745606f4f8cbb6970ee85e6161c9
title: Create or Update Asset From Order Item Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/invocable-actions/actions-obj-create-update-asset-from-order-item.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-update-asset-from-order-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c475553ae4a8177b853c2137a6876c6042681f4c59b3f24358f9673351772e0a
products:
  - Revenue Cloud
---

# Create or Update Asset From Order Item Action

Create assets from individual order items within an order. Track assets after the individual line items of an order reach a certain stage in their lifecycle, such as submitted, fulfilled, or provisioned. If the order item is part of a renewal, an amendment, or a cancellation, existing assets are changed.

This action is available in API version 60.0 and later.

## Special Access Rules

You need the Assetize Order permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createOrUpdateAssetFromOrderItem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`orderId`|string|Required. ID of the order.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`|string|ID of the request to create an asset.|

## Example

**POST**

This sample request is for the Create or Update Asset From Order Item action.


```nolang
{
    "inputs": [
        {
            "orderItemIds": ["802SG000002HixxYAC"]
        }
    ]
}
```

This sample response is for the Create or Update Asset From Order Item action.


```nolang
{
  "actionName": "createOrUpdateAssetFromOrderItem",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "requestId": "b2a2b4b9-845b-4078-980a-759308389604"
  },
  "version": 1
}
```

