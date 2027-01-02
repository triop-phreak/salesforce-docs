---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01f61a6450d969ea1042743d24c3103d33c8227acc46e8f4c3bab765b831a3d6
title: ConnectApi.ProductAttributesToProductEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-attributes-to-product-entry.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attributes-to-product-entry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ba76312c9b479a944051bbb1d0f42e7ebe8e0ba033bafafecd1d81b58a16bee
products:
  - Salesforce Platform
---

# ConnectApi.ProductAttributesToProductEntry

Mapping of an attribute value combination to a variation product ID.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canonicalKey`|String|Attribute API values concatenated with an underscore (\_) based on the sequence number of the attributes in the attribute set.|50.0|
|`productId`|String|Variation product ID for the selection of attributes.|50.0|
|`selectedAttributes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductAttribute​SelectionInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-selection-info.md)>|Ordered list of attribute values and metadata that can be used to form a key that maps to product ID.|50.0|
|`urlName`|String|Variant URL name for the selection of attributes.|59.0|

**See Also**  


-   [ConnectApi.ProductVariationInfo](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-variation-info.md)

