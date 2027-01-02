---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c850a1ba6fbc39f786147b31ee0b356c32fec862a2868450c9a346b1c018c83c
title: ConnectApi.ProductAttributeSetInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-attribute-set-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-set-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dd26567a482690db016f1da5d77a8785369f59e3161fcfe47368b7e5e9cc2d5
products:
  - Salesforce Platform
---

# ConnectApi.ProductAttributeSetInfo

Attribute set metadata.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeInfo`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ProductAttributeInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-info.md)>|Map of the API name of the attribute field to the attribute metadata.|50.0|
|`description`|String|Description of the attribute set.|50.0|
|`developerName`|String|Developer name of the attribute set.|50.0|
|`id`|String|ID of the attribute set.|50.0|
|`masterLabel`|String|Label of the attribute set.|50.0|
|`sequence`|Integer|Sequence of the attribute set for the product.|50.0|

**See Also**  


-   [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-detail.md)

