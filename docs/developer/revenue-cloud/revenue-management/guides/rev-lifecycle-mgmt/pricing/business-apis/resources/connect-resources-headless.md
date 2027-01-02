---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbc54597f86a4ac74b64a1fb82e83cda24976057f1467d1dde4880526bb961fb
title: Pricing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-headless.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-headless.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92435516eef69cf805ad3913da6e2a71fb613d4ad4c81da57e6bfeea7b947762
products:
  - Revenue Cloud
---

# Pricing (POST)

Create and hydrate context instance in a single request. Provide a comprehensive response that contains final pricing details per line items and related errors, if any.

If price waterfall is disabled from Salesforce Pricing Setup in your org, this API doesn't return the waterfall details. You can use the [Price Waterfall API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_pricing_waterfall_fetch.htm) to retrieve the waterfall details if price waterfall persistence is enabled in Salesforce Pricing Setup.

## Resource


```nolang
/connect/core-pricing/pricing
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/pricing
```

## Available Version

60.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configuration​Overrides`|[Configuration Override Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configuration-override-input.md)|Parameters to override the pricing configuration.|Optional|60.0|
|`context​Definition​Id`|String|ID of the context definition that defines the structure of the input data.|Required|60.0|
|`context​Mapping​Id`|String|ID of the context mapping that maps the input data to the context instance.|Required|60.0|
|`json​Data​String`|String|Data to hydrate the context, which must be in JSON format and passed as String. Pass the JSON data as String by using the stringify() method to convert the object to string. The keys in the `jsonDataString` property must be in accordance to the `contextMappingId` property sent in the request. Make sure that the `businessObjectType` value within this property node is set to the sObject used in the context mappings.|Required|60.0|
|`pricing​Procedure​Id`|String|ID or API name of the pricing procedure used for calculating the prices. A pricing procedure is represented as an Expression Set Definition in the system. If you’re an Experience Cloud user, specify the name of the pricing procedure.|Optional|60.0|

## Response Body for POST

[Pricing Output](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-core-pricing-output.md)

