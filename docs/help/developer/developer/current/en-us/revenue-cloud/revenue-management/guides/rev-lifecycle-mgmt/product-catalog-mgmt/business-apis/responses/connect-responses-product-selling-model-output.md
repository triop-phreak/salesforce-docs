---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a46d3699d8f97ce3b5a1ea1a19039761459c84e826eb7cec3ed2ed9c7fa8e5a3
title: Product Selling Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-selling-model-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-selling-model-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c9a4cdef6e7bdd86c7bf4e2c0312219546226c3eb24f99f88d4cea923845d2c
products:
  - Revenue Cloud
---

# Product Selling Model

Output representation of the definition of the product selling model.

## JSON Example


```nolang
"productSellingModel": 
{
  "id": "0jPT10000004CAfMAM",
  "name": "OneTimePSM",
  "pricingTerm": 1,
  "pricingTermUnit": "Months",
  "sellingModelType": "TermDefined",
  "status": "Active"
}
}]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the record.|Small, 60.0|60.0|
|`name`|String|Name of the record.|Small, 60.0|60.0|
|`pricing​Term`|Integer|Duration of the selling model.|Small, 60.0|60.0|
|`pricing​Term​Unit`|String|Units of the pricing term.|Small, 60.0|60.0|
|`selling​Model​Type`|String|Different models of selling the product. Valid values are `OneTime`, `TermDefined`, or `Evergreen`.|Small, 60.0|60.0|
|`status`|String|Status of the selling model. For example, whether the selling model is active and can be used in transactions.|Small, 60.0|60.0|

