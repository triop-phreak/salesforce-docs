---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9ffe2e180b4bca20d7dcc57b1b2a9ced45c10529bbb3026a9e423377494929
title: Initiate Asset Amendment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/invocable-actions/actions-obj-initiate-amend-for-consumer-sales.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/actions-obj-initiate-amend-for-consumer-sales.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65f7bec274189a65e4ffc5762d22b2b379ee9a3a40a22055c4d17baba7befd2e
products:
  - Industry Solutions
---

# Initiate Asset Amendment Action

Initiate an amendment on one or more assets and produce an order or a cart.

This action is available in API version 68.0 and later.

**note:** This is applicable for Consumer Sales for business-to-consumer (B2C).

## Special Access Rules

You need the CME B2C permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/initiateAmendForConsumerSales`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where, `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`assetIds`|string array[]|Required.<br/> A comma-delimited list of asset IDs to amend.|
|`amendmentStartDate`|datetime|Required.<br/> The date on which the amendment takes effect.|
|`outputRecordType`|string|Required.<br/> The type of record to produce from the amendment. Valid values are `Order` and `Cart`.|
|`quantityChange`|number|Optional.<br/> The change in quantity to apply to the amended assets.|
|`opportunityId`|string|Optional.<br/> The ID of the opportunity to associate with the amendment.|
|`contractId`|string|Optional.<br/> The ID of the contract to associate with the amendment.|
|`outputRecordId`|string|Optional.<br/> The ID of an existing record to which the amendment output is added.|
|`skipPricing`|boolean|Optional.<br/> Indicates whether to skip pricing when generating the amendment output.|
|`webStoreId`|string|Optional. Required when `outputRecordType` is `Cart`.<br/> The ID of the web store.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`amendmentRecordId`|string|The ID of the order or cart created by the amendment.|
|`statusUrl`|string|The URL to track the status of the amendment operation.|

## Example

- POST

    - : This sample request is for the Initiate Asset Amendment action.

      
      ```nolang
      {
        "inputs": [
          {
            "assetIds": ["02ixx0000001AbcAAE"],
            "amendmentStartDate": "2026-09-01T00:00:00.000Z",
            "outputRecordType": "Cart",
            "quantityChange": 1,
            "webStoreId": "0ZE0Y0000001234WAA"
          }
        ]
      }
      ```

      This sample response is for the Initiate Asset Amendment action.

      
      ```nolang
      [
        {
          "actionName": "initiateAmendForConsumerSales",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "amendmentRecordId": "801xx0000012AbcAAE",
            "statusUrl": "/services/data/v68.0/connect/consumer/initiate-amend/status/801xx0000012AbcAAE"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

