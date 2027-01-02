---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43513fe0a8ec367f10331452d7b97580d24e801e65e65424dedf7056ef49975c
title: Get Energy Products Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-energy-products.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-energy-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5309b35b23e3a111b0b6d8067ae8d28531f0840bfe993e09176f316cf15f1be5
products:
  - Energy and Utilities
---

# Get Energy Products Action

Retrieve a list of products and pricing details from the Energy and Utilities product catalog that match the specified filter criteria.

This action is available in API version 68.0 and later.

## Special Access Rules

The Get Energy Products action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getEnergyProducts`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`catalogCode`|string|Optional.<br/> The code of the product catalog to search within.|
|`categoryCode`|string|Optional.<br/> The code of the product category to use to filter the products.|
|`priceBookName`|string|Optional.<br/> The name of the active price book to use for pricing. Defaults to Standard Price Book when not provided.|
|`isActive`|boolean|Optional.<br/> Indicates whether to return only active products.|
|`maximumProductsLimit`|int|Optional.<br/> The maximum number of products to return. The default is 200.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`productPricingDetails`|Apex[]|An Apex Connect API response that contains the matching products and their pricing information. Each item contains these fields.<br/> **`productId` (string)**: ID of the product.<br/> **`productName` (string)**: Name of the product.<br/> **`productDescription` (string)**: Description of the product.<br/> **`productCode` (string)**: Product code.<br/> **`listPrice` (number)**: List price of the product.<br/> **`quantity` (number)**: Quantity associated with the product pricing.<br/> **`sellingModelType` (string)**: Selling model type for the product.<br/> **`pricingTermUnit` (string)**: Unit of the pricing term.<br/> **`netItemTotalPriceText` (string)**: Formatted net item total price.<br/> **`productImageUrl` (string)**: URL of the product image.|
|`productCount`|int|The total number of products that match the search criteria.|

## Example

- POST

    - : This sample request is for the Get Energy Products action.

      
      ```nolang
      {
        "inputs": [
          {
            "catalogCode": "COMMODITY_CATALOG",
            "categoryCode": "ADDONPRODUCTS",
            "priceBookName": "Standard Price Book",
            "isActive": true,
            "maximumProductsLimit": 200
          }
        ]
      }
      ```

      This sample response is for the Get Energy Products action.

      
      ```nolang
      [
        {
          "actionName": "getEnergyProducts",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "productPricingDetails": [
              {
                "productId": "01txx0000000AbcAAE",
                "productName": "Green Saver Plan",
                "productDescription": "Residential electricity plan",
                "productCode": "GSP-001",
                "listPrice": 89.50,
                "quantity": 1,
                "sellingModelType": "TermDefined",
                "pricingTermUnit": "Month",
                "netItemTotalPriceText": "89.50",
                "productImageUrl": "https://example.com/images/green-saver.png"
              }
            ],
            "productCount": 1
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

