---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19979423550e0932afcac9e88bd1d5ec3299da7c31e4dca0ae052c955b7d91e5
title: Submit Meter Reads Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-submit-meter-reads.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-submit-meter-reads.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 228949270e64780c500f46632e52af926f0c3b8002ae08a0cb17a44bfb081b58
products:
  - Energy and Utilities
---

# Submit Meter Reads Action

Submit customer-provided or field-collected meter readings to an external billing system for billing calculation.

This action is available in API version 60.0 and later.

## Special Access Rules

The Submit Meter Reads action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/submitMeterReads`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`ExternalReferenceIdentifier`|string|Required.<br/> External reference ID for this meter read submission.|
|`ExternalServicePointId`|string|Required.<br/> ID of the service point in the external billing system.|
|`ExternalMeterId`|string|Required.<br/> ID of the meter in the external billing system.|
|`ReadDate`|date|Required.<br/> Date the meter reading was taken.|
|`ExternalContractIdentifier`|string|Optional.<br/> ID of the associated contract in the external billing system.|
|`Readings`|object array[]|Required.<br/> List of register readings. Maximum of 50 items. Each item contains these fields.<br/> **`registerId` (string, required)**: ID of the meter register.<br/> **`readingValue` (number, required)**: Value of the meter reading.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`registers`|string array[]|Processed register data, returned as JSON strings, one per register.|
|`externalMeterId`|string|ID of the meter in the external billing system.|

## Example

- POST

    - : This sample request is for the Submit Meter Reads action.

      
      ```nolang
      {
        "inputs": [
          {
            "ExternalReferenceIdentifier": "REF123",
            "ExternalServicePointId": "SP456",
            "ExternalMeterId": "MTR789",
            "ReadDate": "2026-06-01",
            "Readings": [
              {
                "registerId": "REG1",
                "readingValue": 6512
              }
            ]
          }
        ]
      }
      ```

      This sample response is for the Submit Meter Reads action.

      
      ```nolang
      [
        {
          "actionName": "submitMeterReads",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "externalMeterId": "MTR789",
            "registers": [
              "{\"registerId\":\"REG1\",\"readingValue\":6512,\"status\":\"Processed\"}"
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

