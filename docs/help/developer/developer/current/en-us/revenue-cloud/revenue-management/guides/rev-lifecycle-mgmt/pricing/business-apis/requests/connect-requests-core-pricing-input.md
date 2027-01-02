---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c8938f8a72bd6944c2261475a990b69b0bf754be6265d94a8bc8673e3059832
title: Pricing Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-core-pricing-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-core-pricing-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32e4e8951969e856a91ef87bbf163fe937aa6c6f2301b66eb9ad8a9da21407fb
products:
  - Revenue Cloud
---

# Pricing Input

Input representation of the details of a Pricing API request.

## JSON Example


```nolang
{
  "contextDefinitionId": "11Oxx0000006PdxEAE",
  "contextMappingId": "11jxx0000004LDDAA2",
  "jsonDataString": {
    "Cart": [
      {
        "id": "cart_1001",
        "cart_id": "cart_1001",
        "PriceBookId": "PriceBookId_1001",
        "businessObjectType": "Cart",
        "CartItem": [
          {
            "id": "lineItem_1001",
            "line_item_id": "lineItem_1001",
            "Quantity": 7,
            "PriceType": "OneTime",
            "Frequency": "",
            "UOM": "",
            "businessObjectType": "CartItem",
            "product_id": "01txx0000006i44AAA",
            "UnitPrice": 6.8,
            "NetUnitPrice": 0,
            "Attribute": [
              {
                "name": "Color",
                "code": "RED",
                "isPriceImpacting": true,
                "businessObjectType": "Attribute",
                "id": "Attribute_1001",
                "attribute_id": "Attribute_1001"
              },
              {
                "name": "Size",
                "code": "10INCH",
                "isPriceImpacting": true,
                "businessObjectType": "Attribute",
                "id": "Attribute_1002",
                "attribute_id": "Attribute_1002"
              }
            ]
          },
          {
            "id": "lineItem_1002",
            "line_item_id": "lineItem_1002",
            "quantity": 3,
            "PriceType": "OneTime",
            "Frequency": "",
            "UOM": "",
            "businessObjectType": "CartItem",
            "product_id": "01txx0000006i2SAAQ",
            "unitprice": 6,
            "NetUnitPrice": 0,
            "Attribute": [
              {
                "name": "Color",
                "code": "BLUE",
                "isPriceImpacting": true,
                "businessObjectType": "Attribute",
                "id": "Attribute_1003",
                "attribute_id": "Attribute_1003"
              },
              {
                "name": "Size",
                "code": "6INCH",
                "isPriceImpacting": true,
                "businessObjectType": "Attribute",
                "id": "Attribute_1004",
                "attribute_id": "Attribute_1004"
              }
            ]
          }
        ]
      }
    ]
  },
  "pricingProcedureId": "9QMxx0000004CKKGA2",
  "configurationOverrides": {
    "skipWaterfall": true,
    "useSessionScopedContext": true,
    "persistContext": true,
    "referenceKey": "referenceKey-12345",
    "displayContext" : false,
    "taggedData": false,
    "isHighVolumeLineItems": false
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configuration​Overrides`|[Configuration Override Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configuration-override-input.md)|Parameters to override the pricing configuration.|Optional|60.0|
|`context​Definition​Id`|String|ID of the context definition that defines the structure of the input data.|Required|60.0|
|`context​Mapping​Id`|String|ID of the context mapping that maps the input data to the context instance.|Required|60.0|
|`json​Data​String`|String|Data to hydrate the context, which must be in JSON format and passed as String. Pass the JSON data as String by using the stringify() method to convert the object to string. The keys in the `jsonDataString` property must be in accordance to the `contextMappingId` property sent in the request. Make sure that the `businessObjectType` value within this property node is set to the sObject used in the context mappings.|Required|60.0|
|`pricing​Procedure​Id`|String|ID or API name of the pricing procedure used for calculating the prices. A pricing procedure is represented as an Expression Set Definition in the system. If you’re an Experience Cloud user, specify the name of the pricing procedure.|Optional|60.0|

