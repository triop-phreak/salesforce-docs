---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2409433c6d5a5fcccd282c64d050b47c08ed3c5643e04010f5650f1f979e31f
title: ConnectApi.ProductChildCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-child-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-child-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65642795e8e02b3f0e9d58601f6c5b77ddf5cbd57e9a7c575fc52f1bdb55e1bb
products:
  - Salesforce Platform
---

# ConnectApi.ProductChildCollection

Collection of child products related to a parent product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Number of child products returned on this page.|57.0|
|`currentPageToken`|String|Current page token, if any.|57.0|
|`currentPageUrl`|String|URL of the current page in the response.|57.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductChild`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-child.md)>|List of child products related to the parent product. The child products are sorted by their configured sequence values, in ascending order, with null values sorted last. If there are no configured sequence values, the child products are sorted by `createdDate`, in ascending order.|57.0|
|`nextPageToken`|String|Token for the next page, if any. A value is included in the response only if a value is returned for `nextPageUrl`.|57.0|
|`nextPageUrl`|String|URL of the next page, if any.|57.0|
|`previousPageToken`|String|Token for the previous page, if any. A value is included in the response only if a value is returned for `previousPageUrl`.|57.0|
|`previousPageUrl`|String|URL of the previous page, if any.|57.0|
|`productClass`|[`ConnectApi.​ProductClass`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductclass)|Class of product. Values are:<ul><li>`Bundle`</li><li>`Set`</li><li>`Simple`</li><li>`Variation`</li><li>`VariationParent`</li></ul>|62.0|
|`total`|Integer|Total number of child products in the collection.|57.0|

