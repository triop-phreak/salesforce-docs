---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 626f086d385f6284440aea4aaa024e67c9510b64d6c2a0ad17f3f619d4ca0d5c
title: ConnectApi.ProductCartItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-cart-item-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-cart-item-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f39407949ee16e9e961a017e59e19f63147819928ba7beaa920c4991af05ea80
products:
  - Salesforce Platform
---

# ConnectApi.ProductCartItemCollection

Items in the cart, grouped by product type.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Number of cart items returned on the current page|60.0|
|`currentPage`|Integer|Current page of cart items. The value matches the requested page number, unless the requested page number exceeds the total number of pages. In this scenario, the current page is the highest available page number.|60.0|
|`hasErrors`|Boolean|Indicates whether at least one of the results contains an error (`True`) or not (`False`).|60.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductCartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-cart-item.md)>|Products in the cart.|60.0|
|`totalItemCount`|Integer|Total number of unique products in the cart.|60.0|
|`totalNumberOfPages`|Integer|Total number of pages for the given page size.|60.0|

