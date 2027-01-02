---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a6f42d6d1ed1bf52f0ef0a4629a2ee2f4fcaed759f2ec1c9234371a3adcadb
title: ConnectApi.ProductVariationInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-variation-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-variation-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aa62183e0d558c8c47720dac0969e1a899a00d38ad1e6842c4f50358de8795c
products:
  - Salesforce Platform
---

# ConnectApi.ProductVariationInfo

Product variation attributes, metadata, and mappings of attribute combinations to variation product IDs.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributesTo​ProductMappings`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductAttributes​ToProductEntry`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attributes-to-product-entry.md)>|List ordered by `ProductAttribute.Sequence` values that map the attribute value combinations to the variation product ID.|50.0|
|`variationAttributeInfo`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ProductAttributeInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-info.md)>|Map of field API name to product attribute information.|51.0|

**See Also**  


-   [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-detail.md)

