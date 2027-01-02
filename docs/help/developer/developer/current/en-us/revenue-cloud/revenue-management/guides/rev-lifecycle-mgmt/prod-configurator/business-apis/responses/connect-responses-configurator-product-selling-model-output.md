---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e69cb581f2b7a0cec33a609b3864b808d16111d0b13ee6db81fcc7229fdf12ad
title: Configurator Product Selling Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configurator-product-selling-model-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-product-selling-model-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4abc05f7be3c4f724de64b25095e349a3bf72f2bb86236b9732881f972a33ba
products:
  - Revenue Cloud
---

# Configurator Product Selling Model

Output representation of the product selling model in a product configuration.

## JSON Example


```nolang

     "productSellingModel": {
         "id": "0jPxx0000000085EAA",
         "name": "Evergreen Annually",
         "pricingTerm": 1,
         "pricingTermUnit": "Annual",
         "sellingModelType": "Evergreen",
         "status": "Active"
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the product selling model.|Small, 60.0|60.0|
|`name`|String|Name of the product selling model.|Small, 60.0|60.0|
|`pricing​Term`|Integer|Pricing term of the product selling model.|Small, 60.0|60.0|
|`pricing​TermUnit`|String|Pricing term unit of the product selling model.|Small, 60.0|60.0|
|`selling​ModelType`|String|Selling model type of the product selling model.|Small, 60.0|60.0|
|`status`|String|Status of the product selling model.|Small, 60.0|60.0|

