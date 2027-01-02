---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0902a20c369af155297c07075782117199d53a1f6066bf38217fe6e6b2773aa7
title: Pricing Waterfall (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-pricing-waterfall-post.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-pricing-waterfall-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61bc6f64aa8a3ed77c53b7a65b0c4892ad58f97d4560f96839adcd9cc0f071d
products:
  - Revenue Cloud
---

# Pricing Waterfall (POST)

Create a log of price waterfall. Price waterfall provides insights into every step of the pricing process.

## Resource


```nolang
/connect/core-pricing/waterfall
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/waterfall
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang

{
      "currencyCode": "USD",
      "executionEndTimestamp": "2023-07-31T20:11:29.625Z",
      "executionId": "executionId1",
      "apiExecutionId": "apiExecutionId1",
      "executionStartTimestamp": null,
      "lineItemId": "item1",
      "output": {
          "Subtotal": 38.25,
          "ListPrice": 10,
          "NetUnitPrice": 7.65
  },
      "waterfall": [{
        "fieldToTagNameMapping": {
            "Product2Id": "ItemProduct",
            "Subtotal": "Subtotal",
            "Pricebook2Id": "Pricebook",
            "Quantity": "ItemQuantity",
            "LineItemId": "SalesTransactionSource",
            "ListPrice": "ItemListPrice"
  },
      "inputParameters": {
          "Product2Id": "01txx0000006i44AAA",
          "Pricebook2Id": "01sxx0000005q9xAAA",
          "Quantity": 5,
          "LineItemId": "item1"
    },
      "outputParameters": {
          "Subtotal": 50,
          "ListPrice": 10
      },
      "pricingElement": {
          "adjustments": [{
              "AdjustmentValue": "95.00",
              "AdjustmentType": "Amount"
           }],
          "description": null,
          "elementType": "ListPrice",
          "name": "List Price"
      },
          "sequence": 1
    },
    {
        "fieldToTagNameMapping": {
            "PriceAdjustmentScheduleId": "ItemDescription",
            "NetUnitPrice": "ItemNetUnitPrice",
            "Product2Id": "ItemProduct",
            "LowerBound": "ItemQuantity",
            "UpperBound": "ItemQuantity",
            "Subtotal": "Subtotal",
            "Quantity": "ItemQuantity",
            "LineItemId": "SalesTransactionSource",
            "InputUnitPrice": "ItemListPrice"
      },
        "inputParameters": {
            "PriceAdjustmentScheduleId": "84Xxx0000004CGSEA2",
            "Product2Id": "01txx0000006i44AAA",
            "LowerBound": 5,
            "UpperBound": 5,
            "Quantity": 5,
            "LineItemId": "item1",
            "InputUnitPrice": 10
       },
        "outputParameters": {
              "NetUnitPrice": 8.5,
              "Subtotal": 42.5
  },
        "pricingElement": {
              "adjustments": [{
              "AdjustmentValue": "15.00",
              "AdjustmentType": "Percentage"
  }],
      "description": null,
      "elementType": "VolumeDiscount",
      "name": "Volume Discount"
    },
      "sequence": 2
      }
  ]
}


```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`context​Definition​VersionId`|String|Context definition version ID of the pricing procedure.|Optional|60.0|
|`context​MappingId`|String|Context mapping ID of the pricing procedure.|Optional|60.0|
|`currency​Code`|String|Currency code such as, USD or INR.|Optional|60.0|
|`executionEnd​Timestamp`|String|End timestamp of procedure execution.|Optional|60.0|
|`execution​Id`|String|Execution ID for a particular execution of a pricing procedure.|Required|60.0|
|`apiExecution​Id`|String|Identifies a pricing procedure execution in the Revenue Cloud Operations Console.|Required|60.0|
|`execution​Start​Timestamp`|String|Start timestamp of procedure execution.|Optional|60.0|
|`lineItem​Id`|String|Line item ID for which the price is being calculated.|Required|60.0|
|`output`|Map\<String, Object>|Output of the pricing procedure.|Optional|60.0|
|`waterfall`|[Pricing Waterfall Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-pricing-waterfall-input.md)[]|Details of the pricing waterfall.|Required|60.0|

## Response Body for POST

[Pricing Generic Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-generic-response.md)

