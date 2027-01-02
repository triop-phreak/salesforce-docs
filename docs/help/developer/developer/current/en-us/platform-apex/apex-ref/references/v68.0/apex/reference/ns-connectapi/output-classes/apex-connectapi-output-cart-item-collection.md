---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8c712af96ed7a953e0369ea9428d67a5ab674d75052faf0191d93e205245f0
title: ConnectApi.CartItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-item-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a21d1da7b1960f688682679edbc8a9a91e5cbe57e936265e18afb8be49445609
products:
  - Salesforce Platform
---

# ConnectApi.CartItemCollection

A collection of items in a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`approaching​Discounts`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of approaching discounts for the cart items.|64.0|
|`cartCoupons`|[`ConnectApi.​CartCouponCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-coupon-collection.md)|Collection of coupons in the cart.|59.0|
|`cartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CartItemResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-result.md)>|Collection of cart item results.|49.0|
|`cartPromotions`|[`ConnectApi.​CartPromotionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-promotion-collection.md)|Collection of promotions in the cart.|59.0|
|`cartSummary`|[`ConnectApi.​CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-summary.md)|Summary of the cart.|49.0|
|`currentPage`|Integer|Current page of cart items. The value matches the requested page number, unless the requested page number exceeds the total number of pages. In this scenario, the current page is the highest available page number.|60.0|
|`currentPageToken`|String|Token identifying the current page.|49.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|49.0|
|`hasErrors`|Boolean|Specifies whether at least one of the results contains an error.|49.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|49.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|49.0|
|`previousPageToken`|String|Token identifying the previous page, or `null` if there isn’t a previous page.|49.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|49.0|
|`totalItemCount`|Integer|Total number of unique products in the cart.|60.0|
|`totalNumberOfPages`|Integer|Total number of pages for the given page size.|60.0|

