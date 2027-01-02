---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7526ed802ee48091fe33a1c0f81bac0f6acd3b59dafd961f9f76a3610da59e3a
title: Product Selling Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-discovery-product-selling-model-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-discovery-product-selling-model-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 354729ee13d4b641a1cf93251d855f09f8c8a06f560d9a5b700f518bb40e8a31
products:
  - Revenue Cloud
---

# Product Selling Model

Product Selling Model Component output representation

## JSON Example


```nolang
{
  "productSellingModel": {
    "doesAutoRenewByDefault": false,
    "id": "0jPSG000000Avcv2AC",
    "name": "One Time",
    "sellingModelType": "OneTime",
    "status": "Active"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`doesAutoRenewByDefault`|Boolean|Indicates whether the product is automatically renewed by default (`true`) or not (`false`).|Small, 67.0|67.0|
|`id`|String|ID of the product selling model.|Small, 67.0|67.0|
|`name`|String|Name of the product selling model.|Small, 67.0|67.0|
|`pricingTerm`|Integer|Pricing term of the product selling model.|Small, 67.0|67.0|
|`pricingTermUnit`|String|Pricing term unit of the product selling model.|Small, 67.0|67.0|
|`sellingModelType`|String|Selling model type associated with the product selling model.|Small, 67.0|67.0|
|`status`|String|Status of the product selling model.|Small, 67.0|67.0|

