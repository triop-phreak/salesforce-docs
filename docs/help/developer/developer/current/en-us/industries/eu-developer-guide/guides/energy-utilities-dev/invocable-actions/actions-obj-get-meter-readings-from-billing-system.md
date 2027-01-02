---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b1fb53d766ac2b69898c4b39c9af65cfa69d3f3a070b47ab13dd62897a93b88
title: Get Meter Readings from Billing System Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-meter-readings-from-billing-system.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-meter-readings-from-billing-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a3d1aed6cb96137ea2aa1cf8b526ae331328095621a8eb53d7622d6e77f71a2
products:
  - Energy and Utilities
---

# Get Meter Readings from Billing System Action

Retrieve historical meter readings for a service point from an external billing system for analysis and billing verification.

This action is available in API version 60.0 and later.

## Special Access Rules

The Get Meter Readings from Billing System action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/getMeterReadingsFromBillingSystem`

**Formats:** JSON, XML

**HTTP Methods:** GET

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`ExternalServicePointId`|string|Required.<br/> ID of the service point in the external billing system for which meter readings are retrieved.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`meterReadings`|string[]|List of JSON strings, each containing one meter reading, including read date, reading value, unit of measure, and register ID.|

## Example

- GET

    - : This sample request is for the Get Meter Readings from Billing System action.

      
      ```nolang
      {
        "inputs": [
          {
            "ExternalServicePointId": "SP456"
          }
        ]
      }
      ```

      This sample response is for the Get Meter Readings from Billing System action.

      
      ```nolang
      [
        {
          "actionName": "getMeterReadingsFromBillingSystem",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "meterReadings": [
              "{\"readDate\":\"2026-05-01\",\"reading\":5432,\"uom\":\"kWh\",\"registerId\":\"REG1\"}",
              "{\"readDate\":\"2026-06-01\",\"reading\":6512,\"uom\":\"kWh\",\"registerId\":\"REG1\"}"
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

