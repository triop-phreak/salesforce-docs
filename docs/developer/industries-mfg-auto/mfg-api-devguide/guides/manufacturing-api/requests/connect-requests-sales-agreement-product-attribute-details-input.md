---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78ecaf0744844629c701f331684ec8ac79a5206bd72e057d639cb9718af3d4b7
title: Sales Agreement Product Attribute Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-sales-agreement-product-attribute-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sales-agreement-product-attribute-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1445bd2828c8becc395a4dd0269cc229f5bb69f3e633807ae3670981f154c7b
products:
  - Manufacturing
---

# Sales Agreement Product Attribute Details Input

Input representation of an attribute associated with a sales agreement product.

## JSON Example


```nolang
{
  "attributeDefinitionName": "Color",
  "attributeValue": "Red",
  "isPriceImpacting": false
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeDefinitionId`|String|The ID of the attribute definition associated with the sales agreement product attribute.|Optional|60.0|
|`attributeDefinitionName`|String|The name of the attribute definition.|Optional|60.0|
|`attributePicklistValueId`|String|The ID of the attribute picklist value associated with the sales agreement product attribute.|Optional|60.0|
|`attributeValue`|String|The value of the sales agreement product attribute.|Optional|60.0|
|`isPriceImpacting`|Boolean|Indicates whether the attribute impacts the price of the product (true) or not (false). The default value is false.|Optional|61.0|

