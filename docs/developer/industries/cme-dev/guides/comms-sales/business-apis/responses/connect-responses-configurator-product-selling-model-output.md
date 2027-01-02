---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3afa113599df37161d2cbcc01b137426ecfdb749f5f57fdb9abe573a64000c3d
title: Configurator Product Selling Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-configurator-product-selling-model-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-product-selling-model-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4abc05f7be3c4f724de64b25095e349a3bf72f2bb86236b9732881f972a33ba
products:
  - Industry Solutions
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

