---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c1762a6dd4fb8d1cc710d99a25ce43bbf035e8cd789d2230548b427dddeab6c
title: ConnectApi.WishlistToCartResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-wishlist-to-cart-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist-to-cart-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3574d1fdba0a6d2ba9509fb25f6f7b50f03aaf6664ca08caa1c99e2ffa1bd15
products:
  - Salesforce Platform
---

# ConnectApi.WishlistToCartResult

Result of adding a wishlist to a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartId`|String|ID of the cart to which the products were added.|49.0|
|`failedWishlist​ToCartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CartItemResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-result.md)>|Wishlist items that weren’t successfully added to the cart.|49.0|
|`productsFailed​Count`|Integer|Total number of products that weren’t added to the cart.|49.0|
|`productsRequested​Count`|Integer|Total number of products requested to add to the cart.|49.0|
|`productsSucceeded​Count`|Integer|Total number of products that were successfully added to the cart.|49.0|
|`succeededWishlist​ToCartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CartItemResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-result.md)>|Wishlist items that were successfully added to the cart.|49.0|

