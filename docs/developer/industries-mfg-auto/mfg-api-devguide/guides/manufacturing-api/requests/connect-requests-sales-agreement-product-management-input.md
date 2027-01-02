---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfa30ec655b2d30d33293bc601534c243b35ee888097f304306a8065b5bb8a3a
title: Sales Agreement Product Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-sales-agreement-product-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-product-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71863c2b971275f978ac6e2b037c52eae05b70e4145281d7d1fe5e14502b88cf
products:
  - Manufacturing
---

# Sales Agreement Product Management Input

Input representation of products and their attributes to create or update in a sales agreement.

## JSON Example

Here’s an example of a request to add a product to a sales agreement:


```nolang
{
  "pricebook2Id": "01sAAC00002tGfhYBE",
  "salesAgreementProductDetails": [
    {
      "product2Id": "01tAAC0000ADt2cYBD",
      "pricebookEntryId": "01uAAC00000nRggYBE",
      "initialPlannedQuantity": 10,
      "salesPrice": 4500
    }
  ]
}
```

Here’s an example of a request that includes a product attribute:


```nolang
{
  "pricebook2Id": "01sAAC00002tGfhYBE",
  "salesAgreementProductDetails": [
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
  ]
}
```

## Properties

**note:** All request properties are optional in the API schema. To add products, provide at least one salesAgreementProductDetails entry with product2Id, pricebookEntryId, initialPlannedQuantity, and salesPrice.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`pricebook2Id`|String|The ID of the price book associated with the sales agreement.|Optional|60.0|
|`salesAgreementProductDetails`|[Sales Agreement Product Details Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-product-details-input.md)[]|The details of the sales agreement product.|Optional|60.0|

