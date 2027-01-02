---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d91d84e1c42946b5fe258b43e2fca62f31b2b8435a78b3fed0dd53fd29f28d1
title: Pricing Waterfall Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-pricing-waterfall-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-waterfall-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c37b0a7a360aa4f6184a15e22cf4b54e6a0752835216e73e713f273c641bdcc0
products:
  - Revenue Cloud
---

# Pricing Waterfall Input

Input representation of the pricing waterfall details.

## JSON Example


```nolang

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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldTo​TagName​Mapping`|Map\<String, String>|Mappings of field to tag names.|Optional|60.0|
|`input​Parameters`|Map\<String, Object>|Input parameters of the pricing element.|Optional|60.0|
|`output​Parameters`|Map\<String, Object>|Output parameters of the pricing element.|Optional|60.0|
|`pricing​Element`|[Adjustment Details Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-adjustment-details-input.md)|Details of the pricing element.|Optional|60.0|
|`sequence`|Integer|Sequence of the pricing element execution.|Optional|60.0|

