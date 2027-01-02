---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 636b218714ad7dfe610ab6abadf584f27d2dc7e30a4fc5e2c9fe05c67ec45a03
title: Get Tariff Configurations Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-tariff-configurations.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-tariff-configurations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fde150cac975b4d22743ab15ac2201f8345582e347babf615914ce06791dd98
products:
  - Energy and Utilities
---

# Get Tariff Configurations Action

Retrieve tariff configurations, including details, attributes, and related metadata, for tariff comparison based on catalog code, category code, and service type.

This action is available in API version 68.0 and later.

## Special Access Rules

The Get Tariff Configurations action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getTariffConfigurations`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`catalogCode`|string|Optional.<br/> The catalog code used to filter tariff configurations.|
|`categoryCode`|string|Optional.<br/> The category code used to filter tariff configurations.|
|`serviceType`|string|Optional.<br/> The service type used to filter tariff configurations.|
|`includeAttributes`|boolean|Optional.<br/> Indicates whether to include tariff attributes in the response.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`commodityConfigResponse`|Apex|An Apex response that contains the commodity configuration details. Contains these fields.<br/> **`success` (boolean)**: Indicates whether configuration retrieval succeeded.<br/> **`attributes` (object[])**: Tariff attributes used for comparison and configuration. Returned when `includeAttributes` is `true`.<br/> **`commodityCatalogList` (object[])**: Catalog and category structure used by tariff comparison.<br/> **`consumptionParamList` (object[])**: Consumption parameters supported for comparison.<br/> **`errors` (object[])**: List of errors returned for invalid or incomplete requests.|

## Example

- POST

    - : This sample request is for the Get Tariff Configurations action.

      
      ```nolang
      {
        "inputs": [
          {
            "catalogCode": "ELEC_CATALOG",
            "categoryCode": "RESIDENTIAL",
            "serviceType": "Electricity",
            "includeAttributes": true
          }
        ]
      }
      ```

      This sample response is for the Get Tariff Configurations action.

      
      ```nolang
      [
        {
          "actionName": "getTariffConfigurations",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "commodityConfigResponse": {
              "success": true,
              "attributes": [],
              "commodityCatalogList": [],
              "consumptionParamList": [],
              "errors": []
            }
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

