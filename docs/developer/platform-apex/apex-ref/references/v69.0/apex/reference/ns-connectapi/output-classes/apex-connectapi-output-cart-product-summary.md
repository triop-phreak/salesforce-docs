---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 249ee24e844a10af11c83bb19a56d8e480d93a795dd26bbe5bd872e18acab46b
title: ConnectApi.CartItemProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-product-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-product-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f640c3cfc95c9312e987e6ec7dfaf64437ce5d02b49860a51bc9e114f99251b0
products:
  - Salesforce Platform
---

# ConnectApi.CartItemProduct

Product summary for a cart item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map of product fields and values.|49.0|
|`name`|String|Name of the product.|49.0|
|`productClass`|[`ConnectApi.​ProductClass`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductclass)|Class of product. Values are:<ul><li>`Bundle`</li><li>`Set`</li><li>`Simple`</li><li>`Variation`</li><li>`VariationParent`</li></ul>|63.0|
|`productId`|String|ID of the product.|49.0|
|`productSubscriptionInformation`|[`ConnectApi.​ProductSellingModel`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-selling-model.md)|Product selling model for subscriptions.|59.0|
|`purchaseQuantityRule`|[`ConnectApi.​PurchaseQuantity​Rule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-purchase-quantity-rule.md)|If one exists, purchase quantity rule for the product.|52.0|
|`productUrlName`|String|SEO-friendly URL name for the product.|64.0|
|`sku`|String|SKU of the product.|49.0|
|`thumbnailImage`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Thumbnail image of the product.|49.0|
|`variationAttributes`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​CartProduct​Attribute`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-product-attribute.md)>|Variation attributes associated with the product.|50.0|

**See Also**  


-   [ConnectApi.AbstractCartItem](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-abstract-cart-item.md)
-   [ConnectApi.WishlistItem](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-wishlist-item.md)

