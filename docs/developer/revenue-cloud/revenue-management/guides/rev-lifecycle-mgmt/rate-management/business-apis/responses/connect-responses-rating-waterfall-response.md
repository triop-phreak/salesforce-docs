---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 616a9fd0033ae6a84f08a11c98883410c4110c71872403d4497e70d7ef3c0480
title: Rating Waterfall Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/business-apis/responses/connect-responses-rating-waterfall-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rating-waterfall-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9099c14ddcd7429588f04c4100d460f1f97082d82c4e812d4b3aa9af4b06227e
products:
  - Revenue Cloud
---

# Rating Waterfall Response

Output representation of a rating waterfall request.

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
|`fieldTo​TagName​Mapping`|Map\<String, String>|Mappings of field to tag names.|Small, 62.0|62.0|
|`input​Parameters`|Map\<String, Object>|Parameters of rating element input.|Small, 62.0|62.0|
|`output​Parameters`|Map\<String, Object>|Parameters of rating element output.|Small, 62.0|62.0|
|`pricing​Element`|[Adjustment Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rate-adjustment-detail.md)|Details of the rate adjustment of a rating element.|Small, 62.0|62.0|
|`sequence`|Integer|Sequence of rating element execution.|Small, 62.0|62.0|

