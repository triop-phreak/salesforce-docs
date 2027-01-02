---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 691a92e85641a2284953c49640a54c2d3db64287d3cad1ad05dd21bc5724b14e
title: ConnectApi.CartCouponCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-coupon-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-coupon-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb31b2365ebf8703c0c0a1308d8e1d5f9605120bac89582c5e8cc23d717f4a49
products:
  - Salesforce Platform
---

# ConnectApi.CartCouponCollection

Collection of coupons related to a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartCoupons`|[`ConnectApi.CartCouponList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-coupon-list.md)|Collection of coupons.|54.0|
|`cartId`|String|ID of the cart.|54.0|
|`cartStatus`|[`ConnectApi.​CartStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartstatus)|Status of the cart. Values are:<ul><li>`Active—`Cart is created and available for modifications, like adding or removing products or promotions.</li><li>`Checkout—`Cart is in checkout. If the customer modifies the cart, the current checkout session is canceled.</li><li>`Closed—`Checkout is complete and an order was created. The cart cannot be modified.</li><li>`PendingClosed—`Cart is marked to be closed, but the request isn't completed yet. The cart can’t be modified. This value is available in API version 57.0 and later.</li><li>`PendingDelete—`Cart is marked for delete, but the request isn't completed yet. The cart can’t be modified.</li><li>`Processing—`Cart is processing. For example, taxes are being calculated. The cart can’t be modified.</li></ul>|54.0|
|`ownerId`|String|ID of the user who owns the cart.|54.0|

