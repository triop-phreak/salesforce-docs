---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a8fb6fba8224a36a8957bbebe23b302c2e559067cad62729b7b844735557463
title: Product Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-recommendation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-recommendation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff34f36c5f4e26bcb12f37c6e2f5fb1bc5a23c56c0b73244919ae8fd4eaef1fc
products:
  - Revenue Cloud
---

# Product Recommendations

Output representation of the fetched product recommendations.

## JSON Example


```nolang
{
  "cursor": "MTAwMDAwMDAwNQ==",
  "errors": [],
  "products": [
    {
      "additionalFields": {},
      "catalogs": [
        {
          "customFields": {},
          "id": "0ZSSG000001875O4AQ",
          "name": "Hardware Catalog",
          "numberOfCategories": 4
        }
      ],
      "categories": [
        {
          "catalogId": "0ZSSG000001875O4AQ",
          "childCategories": [],
          "customFields": {},
          "eligiblePromotions": [],
          "id": "0ZGSG000001DJtv4AG",
          "name": "Accessories",
          "qualificationContext": {
            "isQualified": true
          }
        }
      ],
      "configurationRules": [
        {
          "details": [
            {
              "message": "recommend Mouse from monitor"
            }
          ],
          "type": "recommend"
        }
      ],
      "configureDuringSale": "Allowed",
      "description": "HeyMicky Mouse compatible comes with choice of USB or Wireless connectivity.",
      "displayUrl": "https://5.imimg.com/data5/IS/JP/MY-58678879/computer-mouse.jpg",
      "eligiblePromotions": [],
      "id": "01tSG00000BiywkYAB",
      "isActive": true,
      "isAssetizable": true,
      "isSoldOnlyWithOtherProds": false,
      "name": "Mouse",
      "nodeType": "simpleProduct",
      "prices": [
        {
          "currencyIsoCode": "USD",
          "isDefault": true,
          "isDerived": false,
          "isSelected": false,
          "price": 7.99,
          "priceBookEntryId": "01uSG000004wTsEYAU",
          "priceBookId": "01sSG00000DQCjhYAH",
          "pricingModel": {
            "id": "0jPSG000000Avcv2AC",
            "name": "One Time",
            "pricingModelType": "OneTime"
          }
        }
      ],
      "productClassification": {
        "id": "11BSG00000UNijx2AD"
      },
      "productCode": "MOU001",
      "productSellingModelOptions": [
        {
          "id": "0iOSG000000J64x2AC",
          "isDefault": true,
          "productId": "01tSG00000BiywkYAB",
          "productSellingModel": {
            "doesAutoRenewByDefault": false,
            "id": "0jPSG000000Avcv2AC",
            "name": "One Time",
            "sellingModelType": "OneTime",
            "status": "Active"
          },
          "productSellingModelId": "0jPSG000000Avcv2AC"
        }
      ],
      "productSpecificationType": {
        "name": "Commercial",
        "productSpecificationRecordType": {}
      },
      "qualificationContext": {
        "isQualified": true
      }
    }
  ],
  "success": true,
  "transactionContextId": "0000000p18dq18g002917732061529307c5e047346664b2f81ff3d4845acf2d0"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`cursor`|String|Unique ID to represent the position of each product in the data set.|Small, 67.0|67.0|
|`errors`|[Product Recommendation Errors](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-recommendation-errors-output.md)[]|List of errors encountered during the processing of the API request.|Small, 67.0|67.0|
|`products`|[Recommended Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-recommended-products-output.md)[]|List of recommended products.|Small, 67.0|67.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 67.0|67.0|
|`transactionContextId`|String|ID of the sales transaction context.|Small, 67.0|67.0|

