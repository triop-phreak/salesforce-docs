---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e822d08f136f9ee0be4f3719f77eff8c6f67a5083dcdd48318fb34f93fbfad81
title: ConnectApi.CartPromotionCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-promotion-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-promotion-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd5afca6c14ee0c2d63dcf6205fbdb7591c74687e4859a8d77a1f583278d3671
products:
  - Salesforce Platform
---

# ConnectApi.CartPromotionCollection

All the promotions associated with the cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartId`|String|ID of the cart.|53.0|
|`cartStatus`|[`ConnectApi.​CartStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartstatus)|Status of the cart. Values are:<ul><li>`Active—`Cart is created and available for modifications, like adding or removing products or promotions.</li><li>`Checkout—`Cart is in checkout. If the customer modifies the cart, the current checkout session is canceled.</li><li>`Closed—`Checkout is complete and an order was created. The cart cannot be modified.</li><li>`PendingClosed—`Cart is marked to be closed, but the request isn't completed yet. The cart can’t be modified. This value is available in API version 57.0 and later.</li><li>`PendingDelete—`Cart is marked for delete, but the request isn't completed yet. The cart can’t be modified.</li><li>`Processing—`Cart is processing. For example, taxes are being calculated. The cart can’t be modified.</li></ul>|53.0|
|`currencyIsoCode`|String|Currency ISO code of the cart.|53.0|
|`promotions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CartPromotion​List`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-promotion-list.md)>|Collection of promotions.|53.0|

