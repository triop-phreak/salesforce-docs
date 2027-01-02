---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b08899f760f1e5695ec355f4b4d9c4882e9f3c8370efb7508cf5a09e70478a90
title: ConnectApi.WishlistItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-wishlist-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01c8bc4bf3d53f5031ac3c8288ac904ad991964fb870968906977340d13cf8cb
products:
  - Salesforce Platform
---

# ConnectApi.WishlistItem

Item in a wishlist.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the product.|49.0|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error information.|49.0|
|`listPrice`|Double|List price of the wishlist item.|49.0|
|`productSummary`|[`ConnectApi.​CartItemProduct`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-product-summary.md)|Product summary for the wishlist item.|49.0|
|`salesPrice`|Double|Sales price of the wishlist item.|49.0|
|`wishlistItemId`|String|ID of the wishlist item.|49.0|

**See Also**  


-   [ConnectApi.WishlistItemCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-wishlist-item-collection.md)

