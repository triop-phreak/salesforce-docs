---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34eb701c5792e43e210267f466b234314c8cbc43fa6e7970d5fdf42c79bdfc35
title: Create or Update Asset From Order Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/invocable-actions/actions-obj-create-update-asset-from-order.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/actions-obj-create-update-asset-from-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e53716657c2b21a9e27c47be184182a5bff748c36d0da0d2a00aec3e021b8b56
products:
  - Industry Solutions
---

# Create or Update Asset From Order Action

Create an asset for each order item in the specified order. New assets are created for a new order. Modify existing assets for change order requests, such as a renewal or a cancellation.

When the custom product name for an order line item has a value, the asset name is set to custom product name.

This action is available in API version 60.0 and later.

**note:** This is applicable for Consumer Sales for business-to-consumer (B2C).

## Special Access Rules

You need the Assetize Order permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/createOrUpdateAssetFromOrder`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where, `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`orderId`|string|Required.<br/> ID of the order.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`||ID of the request to create an asset.|

## Example

- POST

    - : This sample request is for the Create or Update Asset From Order action.

      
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

