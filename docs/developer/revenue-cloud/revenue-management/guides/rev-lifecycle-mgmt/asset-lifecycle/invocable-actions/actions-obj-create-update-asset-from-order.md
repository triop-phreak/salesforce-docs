---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fee588a3172a48ece3a28bfab84cc0d5ccdc7fb3443e75ef81a0be8c6f6c9d9
title: Create or Update Asset From Order Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/invocable-actions/actions-obj-create-update-asset-from-order.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-update-asset-from-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5554000d234f51f5698db7afb0913dbfc43ec526403c71a4b7ae98eceb05402b
products:
  - Revenue Cloud
---

# Create or Update Asset From Order Action

Create an asset for each order item in the specified order. New assets are created for a new order. Modify existing assets for change order requests, such as a renewal or a cancellation.

When the custom product name for an order line item has a value, the asset name is set to custom product name.

This action is available in API version 60.0 and later.

## Special Access Rules

You need the Assetize Order permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createOrUpdateAssetFromOrder`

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

This sample request is for the Create or Update Asset From Order action.


```nolang
{
  "inputs": [
    {
      "orderId": "801DE000000oJfAYAU"
    }
  ]
}
```

This sample response is for the Create or Update Asset From Order action.


```nolang
[
    {
        "actionName": "createOrUpdateAssetFromOrder",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "requestId": "3b89392d-6987-40d9-9190-d18fdb5cb849"
        }
    }
]
```

