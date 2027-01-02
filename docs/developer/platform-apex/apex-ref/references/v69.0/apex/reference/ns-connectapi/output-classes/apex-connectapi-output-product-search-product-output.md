---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa907fc458c5ad906ac3baebff14a6e2ab428bf4b03db635469e110537e3aec2
title: ConnectApi.ProductSearchProductOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-search-product-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-search-product-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 037d1311e1b563f6b6df693da9db4e4c3050826769f6a012f8f4f37962e2d504
products:
  - Salesforce Platform
---

# ConnectApi.ProductSearchProductOutputRepresentation

Product found by a product search.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description of the product.|59.0|
|`image`|`ConnectApi.ProductSearchImageOutputRepresentation`|Image of the product.|59.0|
|`name`|String|Name of the product.|59.0|
|`productClass`|String|Class of the product.|59.0|
|`stockKeepingUnit`|String|Stock Keeping Unit (SKU) of the product.|59.0|
|`variationAttributeSet`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`ConnectApi.ProductVariationAttributeOutputRepresentation`>|Variation attribute set of the product.|59.0|

