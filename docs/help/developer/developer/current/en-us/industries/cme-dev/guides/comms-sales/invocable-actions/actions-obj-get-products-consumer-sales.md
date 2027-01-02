---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1fa318266947e05de8bbf615f2632d55704a91feba254ff6db6bc97839d5459
title: Get Products for Consumer Sales Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/invocable-actions/actions-obj-get-products-consumer-sales.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/actions-obj-get-products-consumer-sales.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7de83e9255b871cc3775d8c9f27f4fab9927e8d8b0557fddcf96b85cf7fe2d7
products:
  - Industry Solutions
---

# Get Products for Consumer Sales Action

Retrieve a list of products for Consumer Sales.

This action is available in API version 68.0 and later.

**note:** This is applicable for Consumer Sales for business-to-consumer (B2C).

## Special Access Rules

You need the CME B2C permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getProductsConsumerSales`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where, `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`categoryId`|string|Optional.<br/> The ID of the category from which products are retrieved.|
|`catalogId`|string|Optional.<br/> The ID of the catalog from which products are retrieved.|
|`priceBookId`|string|Optional.<br/> The ID of the price book used to price the returned products.|
|`currencyCode`|string|Optional.<br/> The ISO currency code used to price the returned products.|
|`productLimit`|int|Optional.<br/> The maximum number of products to return in the response.|
|`paginationCursor`|string|Optional.<br/> The pagination cursor returned by a previous product list response.|
|`correlationId`|string|Optional.<br/> The correlation ID for the product list.|
|`enablePricing`|boolean|Optional.<br/> Indicates whether to compute pricing for the returned products.|
|`enableQualification`|boolean|Optional.<br/> Indicates whether to compute qualification for the returned products.|
|`contextDefinition`|string|Optional.<br/> The context definition used to evaluate the product listing.|
|`contextMapping`|string|Optional.<br/> The context mapping used to evaluate the product listing.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`productList`|string|The product list in JSON format.|
|`correlationId`|string|The correlation ID for the product list.|
|`contextId`|string|The ID of the sales transaction context associated with the product list response.|
|`paginationCursor`|string|The pagination cursor for the next page of results.|

## Example

- POST

    - : This sample request is for the Get Products for Consumer Sales action.

      
      ```nolang
      {
        "inputs": [
          {
            "catalogId": "0ZSxx0000004CjrGAE",
            "categoryId": "0ZGxx0000004CjrGAE",
            "priceBookId": "01sxx0000004CjrAAE",
            "currencyCode": "USD",
            "productLimit": 50,
            "enablePricing": true,
            "enableQualification": true,
            "correlationId": "cme-pl-001"
          }
        ]
      }
      ```

      This sample response is for the Get Products for Consumer Sales action.

      
      ```nolang
      [
        {
          "actionName": "getProductsConsumerSales",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "productList": "[{\"productId\":\"01txx0000004CjrAAE\",\"name\":\"Unlimited Wireless Plan\"}]",
            "correlationId": "cme-pl-001",
            "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708",
            "paginationCursor": "eyJwYWdlIjoyfQ=="
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

