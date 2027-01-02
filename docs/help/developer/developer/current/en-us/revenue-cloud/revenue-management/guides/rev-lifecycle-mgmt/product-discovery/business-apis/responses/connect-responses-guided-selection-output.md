---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 713082d30c4962ec23c28f39f91cebb2a8fac4da5f88c58b4b0ec96acda91fe5
title: Guided Selection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-guided-selection-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-guided-selection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c41ded7f20bfc590febe4fd752e96c84db34e6f7916505455355d73789fc8c50
products:
  - Revenue Cloud
---

# Guided Selection

Output representation of the details of a guided selection.

## JSON Example


```nolang
{
  "apiStatus": {
    "messages": [],
    "statusCode": "FETCHED_DETAILS_SUCCESSFULLY"
  },
  "correlationId": "corrId",
  "cursor": "MTAwMDAwMDAwNg==",
  "searchTerms": [
    {
      "term": "IPhone"
    },
    {
      "term": "4GB"
    },
    {
      "term": "64GB"
    }
  ],
  "result": [
    {
      "additionalFields": {
        "CustomField1__c": "TextValue",
        "CustomField2__c": "10",
        "StandardField1": "false"
      },
      "description": "IPhone-13",
      "id": "01txx0000006kYwAAI",
      "name": "Sample product 1",
      "prices": [
        {
          "price": 150,
          "priceBookEntryId": "12Axx0000004DF7EAM",
          "priceBookId": "01sxx0000005puLAAQ",
          "pricingModel": {
            "frequency": "Monthly",
            "id": "12Bxx000000CiCDEA0",
            "name": "IPhone-13",
            "occurrence": 6,
            "pricingModelType": "Recurring"
          }
        },
        {
          "price": 400,
          "priceBookEntryId": "12Axx0000004DGjEAM",
          "priceBookId": "01sxx0000005puLAAQ",
          "pricingModel": {
            "id": "12Bxx000000CiCCEA0",
            "name": "IPhone-13",
            "pricingModelType": "OneTime"
          }
        }
      ],
      "qualificationContext": {
        "isQualified": true
      }
    }
  ]
}
```

This example shows a sample response with details of eligible promotions.


```nolang
{
  "apiStatus": {
    "messages": [],
    "statusCode": "FETCHED_DETAILS_SUCCESSFULLY"
  },
  "correlationId": "corrId",
  "cursor": "MTAwMDAwMDAwNg==",
  "searchTerms": [
    {
      "term": "IPhone",
      "tags": [
        "deviceType",
        "mobile"
      ]
    },
    {
      "term": "4GB",
      "tags": [
        "RAM"
      ]
    },
    {
      "term": "64GB",
      "tags": [
        "Storage"
      ]
    }
  ],
  "result": [
    {
      "additionalFields": {
        "CustomField1__c": "TextValue",
        "CustomField2__c": "10",
        "StandardField1": "false"
      },
      "description": "IPhone-13",
      "id": "01txx0000006kYwAAI",
      "name": "Sample product 1",
      "prices": [
        {
          "price": 150,
          "priceBookEntryId": "12Axx0000004DF7EAM",
          "priceBookId": "01sxx0000005puLAAQ",
          "pricingModel": {
            "frequency": "Monthly",
            "id": "12Bxx000000CiCDEA0",
            "name": "IPhone-13",
            "occurrence": 6,
            "pricingModelType": "Recurring"
          }
        },
        {
          "price": 400,
          "priceBookEntryId": "12Axx0000004DGjEAM",
          "priceBookId": "01sxx0000005puLAAQ",
          "pricingModel": {
            "id": "12Bxx000000CiCCEA0",
            "name": "IPhone-13",
            "pricingModelType": "OneTime"
          }
        }
      ],
      "qualificationContext": {
        "isQualified": true
      },
      "eligiblePromotions": [
        {
          "id": "0ZPxx0000000001AAA",
          "name": "IPhone_Promotion_2025",
          "displayName": "iPhone Special Offer",
          "description": "Get 15% off on iPhone 13",
          "priority": 100,
          "startDateTime": "2025-03-01T00:00:00Z",
          "endDateTime": "2025-03-31T23:59:59Z",
          "isAutomatic": true,
          "isCategoryPromo": false,
          "isProductPromo": true,
          "couponCode": null,
          "termsAndConditions": "Valid on iPhone 13 models only."
        },
        {
          "id": "0ZPxx0000000002AAA",
          "name": "Memory_Upgrade_Deal",
          "displayName": "Free Memory Upgrade",
          "description": "Upgrade to 128GB for the price of 64GB",
          "priority": 90,
          "startDateTime": "2025-02-01T00:00:00Z",
          "endDateTime": "2025-12-31T23:59:59Z",
          "isAutomatic": false,
          "isCategoryPromo": false,
          "isProductPromo": true,
          "couponCode": "MEMORY128",
          "termsAndConditions": "Applies to select iPhone models."
        }
      ]
    }
  ]
}
```

This example shows a sample request to run visibility rules.


```nolang
{
  "apiStatus": {
    "messages": [],
    "statusCode": "FetchedDetailsSuccessfully"
  },
  "correlationId": "ef4f324d-b6d9-47ca-9e78-c6ec60ca5b23",
  "cursor": "MTAwMDAwMDAwNg==",
  "offSet": 1,
  "result": [
    {
      "additionalFields": {},
      "attributeCategories": [],
      "catalogs": [
        {
          "customFields": {},
          "id": "0ZSVW000000AhdC4AS",
          "name": "QuantumBit Hardware",
          "numberOfCategories": 11
        }
      ],
      "categories": [
        {
          "catalogId": "0ZSVW000000AhdC4AS",
          "childCategories": [],
          "customFields": {},
          "eligiblePromotions": [],
          "id": "0ZGVW000000IUEC4A4",
          "name": "Memory"
        }
      ],
      "childProducts": [],
      "childVariationIds": [],
      "configurationRules": [
        {
          "details": [
            {
              "message": "32GB RDIMM disables 128GB LRDIMM"
            }
          ],
          "type": "disable"
        }
      ],
      "configureDuringSale": "Allowed",
      "description": "128GB RDIMM",
      "displayUrl": "/resource/ram_32GB_RDIMM",
      "eligiblePromotions": [],
      "id": "01tVW000003l7v5YAA",
      "isActive": true,
      "isAssetizable": true,
      "isSoldOnlyWithOtherProds": false,
      "name": "128GB LRDIMM",
      "nodeType": "simpleProduct",
      "prices": [
        {
          "currencyIsoCode": "USD",
          "isDefault": true,
          "isDerived": false,
          "isSelected": false,
          "price": 0,
          "priceBookEntryId": "01uVW000000jzfJYAQ",
          "priceBookId": "01sVW0000024PZlYAM",
          "pricingModel": {
            "id": "0jPVW0000001fh42AA",
            "name": "One-Time",
            "pricingModelType": "OneTime"
          }
        }
      ],
      "productClass": "Simple",
      "productClassification": {},
      "productCode": "QB-MEM 128GB",
      "productComponentGroups": [],
      "productSellingModelOptions": [
        {
          "id": "0iOVW00000049xS2AQ",
          "isDefault": true,
          "productId": "01tVW000003l7v5YAA",
          "productSellingModel": {
            "doesAutoRenewByDefault": false,
            "id": "0jPVW0000001fh42AA",
            "name": "One-Time",
            "sellingModelType": "OneTime",
            "status": "Active"
          },
          "productSellingModelId": "0jPVW0000001fh42AA"
        }
      ],
      "productUnitOfMeasures": []
    }
  ],
  "searchTerms": [
    {
      "tags": [],
      "term": "128GB LRDIMM"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiStatus`|[API Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-api-status-output.md)|Status of the API request.|Small, 62.0|62.0|
|`correlation​Id`|String|Unique ID of the request.|Small, 62.0|62.0|
|`cursor`|String|Unique ID to represent the position of each product in the dataset.|Small, 62.0|62.0|
|`result`|Any response body|Result that contains the list of products as per the requested resource.|Small, 62.0|62.0|
|`searchTerms`|[Guided Selection Search Term](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-guided-selection-search-term-output.md)[]|Search terms for the guided selection.|Small, 62.0|62.0|

