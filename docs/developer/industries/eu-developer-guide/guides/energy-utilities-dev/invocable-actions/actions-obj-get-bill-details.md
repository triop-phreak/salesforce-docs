---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bedbc2945b18085f10fc01a280f437c5ba5de84799a7b71e5a9e39fe8491bf70
title: Get Bill Details Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-bill-details.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-bill-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5aac872cba4453f4407102c081c4b1342c83553f8aabe174a679f0540ebcdbc
products:
  - Energy and Utilities
---

# Get Bill Details Action

Retrieve detailed line item information for a specific bill from an external billing system.

This action is available in API version 60.0 and later.

## Special Access Rules

The Get Bill Details action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/getBillDetails`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`externalBillId`|string|Required.<br/> ID of the bill in the external billing system.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`billLineItems`|string array[]|List of JSON strings, each containing details for one line item on the bill, such as charge type, amount, usage, and unit of measure.|

## Example

- POST

    - : This sample request is for the Get Bill Details action.

      
      ```nolang
      {
        "inputs": [
          {
            "externalBillId": "B123"
          }
        ]
      }
      ```

      This sample response is for the Get Bill Details action.

      
      ```nolang
      [
        {
          "actionName": "getBillDetails",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "billLineItems": [
              "{\"lineType\":\"Energy Charge\",\"amount\":120.00,\"usage\":1000,\"uom\":\"kWh\"}",
              "{\"lineType\":\"Service Fee\",\"amount\":25.50}"
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

