---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20b0f65a208c258dbe3d5f06c8ad30a2a97928b870a379d5ee8e85117b7b0b68
title: Pricing Waterfall Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-water-fall-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-water-fall-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e592249899580032fdbf8219ec28243923e268fccf4a9911969de389395b906b
products:
  - Revenue Cloud
---

# Pricing Waterfall Response

Output representation of a pricing waterfall request.

## JSON Example


```nolang
{
  "inputParameters": {
    "productId": "01txx0000006i2SAAQ",
    "pricebookId": "01sxx0000005ptpAAA",
    "pricingModelType": "OneTime"
  },
  "fieldToTagNameMapping": {
    "Product2Id": "ItemProduct",
    "Subtotal": "Subtotal",
    "Pricebook2Id": "Pricebook",
    "Quantity": "ItemQuantity",
    "LineItemId": "SalesTransactionSource",
    "ListPrice": "ItemListPrice"
  },
  "sequence": 0,
  "outputParameters": {
    "listPrice": "10"
  },
  "pricingElement": {
    "adjustments": [
      {
        "adjustmentType": null,
        "adjustmentValue": null
      }
    ],
    "name": "List Price"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fieldTo​TagName​Mapping`|Map\<String, String>|Mappings of field to tag names.|Small, 60.0|60.0|
|`input​Parameters`|Map\<String, Object>|Parameters of pricing element input.|Small, 60.0|60.0|
|`output​Parameters`|Map\<String, Object>|Parameters of pricing element output.|Small, 60.0|60.0|
|`pricing​Element`|[Adjustment Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-adjustment-detail.md)|Details of the price adjustment of a pricing element.|Small, 60.0|60.0|
|`sequence`|Integer|Sequence of pricing element execution.|Small, 60.0|60.0|

