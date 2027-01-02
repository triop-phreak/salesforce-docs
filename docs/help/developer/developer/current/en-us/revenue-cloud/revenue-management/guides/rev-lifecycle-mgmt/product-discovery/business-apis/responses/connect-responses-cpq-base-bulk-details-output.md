---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57283614562ae63713ac9154cf0cf098425e9f44fea836c02e7b0806cbbf3137
title: Bulk Product Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-cpq-base-bulk-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-cpq-base-bulk-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 745755cab56d3eebefdd3485ae4f0eb09a10b5c9d2f98aa8372679f0675d7ed4
products:
  - Revenue Cloud
---

# Bulk Product Details

Output representation of the response that contains the details of multiple products.

## JSON Example


```nolang
{
  "apiStatus": {
    "messages": [],
    "statusCode": "FetchedDetailsSuccessfully"
  },
  "contextId": "c68c7c7e85f3ea5b0e7bcfefc0f2dba9bbd24bfe2f4240ca589af50e473e2242",
  "correlationId": "de9a674c-1807-438c-ac78-2c96f4655325",
  "result": [
    {
      "additionalFields": [],
      "attributeCategories": [],
      "attributes": [],
      "catalogs": [],
      "childProducts": [],
      "id": "01txx0000006ivJAAQ",
      "isActive": true,
      "isAssetizable": true,
      "isSoldOnlyWithOtherProds": false,
      "name": "iPhone12",
      "nodeType": "simpleProduct",
      "prices": [
        {
          "currencyIsoCode": "USD",
          "isDefault": false,
          "isSelected": true,
          "price": 100,
          "priceBookEntryId": "01uxx0000008zUkAAI",
          "priceBookId": "01sxx0000005qxxAAA",
          "pricingModel": {
            "id": "0jPxx000000009hEAA",
            "name": "OneTime",
            "pricingModelType": "OneTime"
          }
        },
        {
          "currencyIsoCode": "USD",
          "isDefault": true,
          "isSelected": false,
          "price": 15,
          "priceBookEntryId": "01uxx0000008zUmAAI",
          "priceBookId": "01sxx0000005qxxAAA",
          "pricingModel": {
            "frequency": "Months",
            "id": "0jPxx000000009iEAA",
            "name": "Monthly",
            "occurrence": 1,
            "pricingModelType": "TermDefined"
          }
        }
      ],
      "productClassification": {},
      "productCode": "iPhone12",
      "productComponentGroups": [],
      "productSellingModelOptions": [
        {
          "id": "0iOxx00000000EfEAI",
          "productId": "01txx0000006ivJAAQ",
          "productSellingModel": {
            "id": "0jPxx000000009iEAA",
            "name": "Monthly",
            "pricingTerm": 1,
            "pricingTermUnit": "Months",
            "sellingModelType": "TermDefined",
            "status": "Active"
          },
          "productSellingModelId": "0jPxx000000009iEAA"
        },
        {
          "id": "0iOxx00000000EgEAI",
          "productId": "01txx0000006ivJAAQ",
          "productSellingModel": {
            "id": "0jPxx000000009hEAA",
            "name": "OneTime",
            "sellingModelType": "OneTime",
            "status": "Active"
          },
          "productSellingModelId": "0jPxx000000009hEAA"
        }
      ],
      "productSpecificationType": {
        "name": "ProdSpecRecType1",
        "productSpecificationRecordType": {}
      },
      "qualificationContext": {
        "isQualified": true
      }
    },
    {
      "additionalFields": [],
      "attributeCategories": [],
      "attributes": [],
      "catalogs": [],
      "childProducts": [],
      "id": "01txx0000006ivLAAQ",
      "isActive": true,
      "isAssetizable": true,
      "isSoldOnlyWithOtherProds": false,
      "name": "iPhone13",
      "nodeType": "simpleProduct",
      "prices": [
        {
          "currencyIsoCode": "USD",
          "isDefault": true,
          "isSelected": false,
          "price": 1520,
          "priceBookEntryId": "01uxx0000008zUpAAI",
          "priceBookId": "01sxx0000005qxxAAA",
          "pricingModel": {
            "id": "0jPxx000000009hEAA",
            "name": "OneTime",
            "pricingModelType": "OneTime"
          }
        },
        {
          "currencyIsoCode": "USD",
          "isDefault": false,
          "isSelected": false,
          "price": 152,
          "priceBookEntryId": "01uxx0000008zUqAAI",
          "priceBookId": "01sxx0000005qxxAAA",
          "pricingModel": {
            "frequency": "Months",
            "id": "0jPxx000000009iEAA",
            "name": "Monthly",
            "occurrence": 1,
            "pricingModelType": "TermDefined"
          }
        }
      ],
      "productClassification": {},
      "productCode": "iPhone13",
      "productComponentGroups": [],
      "productSellingModelOptions": [
        {
          "id": "0iOxx00000000EbEAI",
          "productId": "01txx0000006ivLAAQ",
          "productSellingModel": {
            "id": "0jPxx000000009iEAA",
            "name": "Monthly",
            "pricingTerm": 1,
            "pricingTermUnit": "Months",
            "sellingModelType": "TermDefined",
            "status": "Active"
          },
          "productSellingModelId": "0jPxx000000009iEAA"
        },
        {
          "id": "0iOxx00000000EeEAI",
          "productId": "01txx0000006ivLAAQ",
          "productSellingModel": {
            "id": "0jPxx000000009hEAA",
            "name": "OneTime",
            "sellingModelType": "OneTime",
            "status": "Active"
          },
          "productSellingModelId": "0jPxx000000009hEAA"
        }
      ],
      "productSpecificationType": {
        "name": "ProdSpecRecType1",
        "productSpecificationRecordType": {}
      },
      "qualificationContext": {
        "isQualified": true
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`api​Status`|[API Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-api-status-output.md)[]|Status of the API request.|Small, 61.0|61.0|
|`context​Id`|String|ID of the context.|Small, 61.0|61.0|
|`correlation​Id`|String|Unique identifier of the request.|Small, 61.0|61.0|
|`result`|Any response body|Result that contains the details of products.|Small, 61.0|61.0|
|`user​Context`|[User Context](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-user-context-output.md)[]|User context details. For example, account ID or contact ID.|Small, 61.0|61.0|

