---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b1569f770fabd59a058ac8d03d8b5f47b7461ba2332df5517b1f65e25e3f742
title: Get Fully Priced Products Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-fully-priced-products.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-fully-priced-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bf0a72901f7ee7f6e05528153766ba2cecaa7b88606150217b0c323c2dc7325
products:
  - Energy and Utilities
---

# Get Fully Priced Products Action

Retrieve fully priced offerings and product hierarchy configurations inside a comparison flow.

This action is available in API version 68.0 and later.

## Special Access Rules

The Get Fully Priced Products action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getFullyPricedProducts`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`catalogCode`|string|Required.<br/> The catalog code used to retrieve fully priced products.|
|`priceBookId`|string|Required.<br/> The ID of the price book used to evaluate individual product pricing details.|
|`webstoreName`|string|Required.<br/> The name of the webstore used to retrieve fully priced products.|
|`servicePoints`|Apex[]|Required.<br/> A collection of Apex `ConnectApi.EUServicePoint` objects that store infrastructure usage metrics and service parameters. Each item contains these fields.<br/> **`marketIdentifier` (string)**: Market identifier for the service point.<br/> **`distributionArea` (string)**: Distribution area for the service point.<br/> **`tariffAttributes` (object[])**: Tariff attributes for the service point, each with an attribute name and value.<br/> **`consumption` (object)**: Consumption details for the service point, including annual consumption and unit of measure.|
|`recommendedProductsCount`|int|Optional.<br/> The maximum number of parent recommended product listings returned from the priced product results.|
|`tariffAttributeValues`|Apex[]|Optional.<br/> A collection of Apex `ConnectApi.EUTariffAttributeVal` criteria used to filter items by shared utility rules. Each item contains these fields.<br/> **`attributeName` (string)**: Name of the tariff attribute.<br/> **`attributeValue` (string)**: Value of the tariff attribute.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`fullyPricedProductOutput`|Apex|An Apex response that contains the fully priced product with product configurations, pricing details, and customizability flags. Contains these fields.<br/> **`success` (boolean)**: Indicates whether the request was processed successfully.<br/> **`euFullyPricedProducts` (object)**: Fully priced product configuration payload for the request context.<br/> **`errors` (object[])**: List of errors returned when the pricing request can't be completed.|

## Example

- POST

    - : This sample request is for the Get Fully Priced Products action.

      
      ```nolang
      {
        "inputs": [
          {
            "catalogCode": "ELEC_CATALOG",
            "priceBookId": "01sxx0000004AbcAAE",
            "webstoreName": "EnergyStore",
            "servicePoints": [
              {
                "marketIdentifier": "MKT001",
                "distributionArea": "AREA_01",
                "tariffAttributes": [
                  {
                    "attributeName": "paymentMethod",
                    "attributeValue": "DirectDebit"
                  }
                ],
                "consumption": {
                  "annualConsumption": 3500,
                  "unit": "kWh"
                }
              }
            ],
            "recommendedProductsCount": 5,
            "tariffAttributeValues": [
              {
                "attributeName": "contractLength",
                "attributeValue": "12"
              }
            ]
          }
        ]
      }
      ```

      This sample response is for the Get Fully Priced Products action.

      
      ```nolang
      [
        {
          "actionName": "getFullyPricedProducts",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "fullyPricedProductOutput": {
              "success": true,
              "euFullyPricedProducts": {
                "productId": "01txx0000000AbcAAE",
                "productName": "Green Saver Plan",
                "netUnitPrice": 89.5
              },
              "errors": []
            }
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

