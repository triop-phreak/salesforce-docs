---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dde0ac99e3c609bf3c9aca3d1a21bec14aef8471fc1d45d883814acd7cf8f545
title: Sales Agreement Product Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-sales-agreement-product-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-product-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b32af49ed1d7b0b75ba1311d0136136abcc9e5a171ee45e6e9b36ec787b4326c
products:
  - Manufacturing
---

# Sales Agreement Product Details Input

Input representation of a product and its pricing, quantity, and attribute details for a sales agreement.

## JSON Example


```nolang
{
  "product2Id": "01tAAC0000ADt2cYBD",
  "pricebookEntryId": "01uAAC00000nRggYBE",
  "initialPlannedQuantity": 10,
  "salesPrice": 4500,
  "discountPercentage": 5,
  "salesAgreementProductAttributeDetails": [
    {
      "attributeDefinitionName": "Color",
      "attributeValue": "Red",
      "isPriceImpacting": false
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`discountPercentage`|Double|Percent of discount offered on the sales price.|Optional|60.0|
|`guidancePrice`|Double|The guidance price that's calculated using the pricing rules.|Optional|60.0|
|`initialPlannedQuantity`|Double|The total quantity of the product that you initially plan to sell across the sales agreement term.|Optional|60.0|
|`lastPricingExecIdentifier`|String|The unique identifier for the last price waterfall information.|Optional|60.0|
|`pricebookEntryId`|String|The ID of the price book entry associated with the sales agreement product.|Optional|60.0|
|`product2Id`|String|The ID of the product in the sales agreement product.|Optional|60.0|
|`salesAgreementProductAttributeDetails`|[Sales Agreement Product Attribute Details Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-product-attribute-details-input.md)[]|The details of the sales agreement product attribute.|Optional|60.0|
|`salesAgreementProductId`|String|The ID of the sales agreement product. Specify this ID when updating an existing product in the sales agreement.|Optional|60.0|
|`salesPrice`|Double|Price per unit at which you initially decide to sell the product.|Optional|60.0|

