---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd644e169aea481aa100a9db26e8d21b7c7ca745b3d29841a2939f90b728b8a3
title: ConnectApi.CartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65aa913847393109d036a688f4ccacb9c6253f11ff081351860ff3a22f7aa052
products:
  - Salesforce Platform
---

# ConnectApi.CartItem

An item in a cart.

Subclass of [ConnectApi.AbstractCartItem](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-cart-item.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Currency ISO code of the cart.|57.0|
|`cartData`|[`ConnectApi.​CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-collection.md)|Collection of items in the cart.|64.0|
|`firstPymt​TotalAmount`|String|For subscription items, the first payment amount after adjustments and taxes. For non-subscription products, the value is the same as `totalAmount`.|60.0|
|`firstPymt​TotalListPrice`|String|For subscription items, the total list price of the first payment. For non-subscription items, the value is the same as `totalListPrice`.|63.0|
|`firstPymtTotalPrice`|String|For subscription items, the first term price, including adjustments but excluding taxes. For non-subscription items, the total price, including adjustments but excluding taxes.|60.0|
|`firstPymtTotalTax`|String|For subscription items, the tax amount on the first payment. For non-subscription products, the value is the same as `totalTax`.|60.0|
|`itemizedAdjustment​Amount`|String|Total itemized adjustment amount for the item, including promotions and excluding taxes.|52.0|
|`listPrice`|String|List price for the item.|49.0|
|`productClass`|[`ConnectApi.​ProductClass`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductclass)|Class of product. Values are:<ul><li>`Bundle`</li><li>`Set`</li><li>`Simple`</li><li>`Variation`</li><li>`VariationParent`</li></ul>|62.0|
|`salesPrice`|String|Sales price for the item.|49.0|
|`totalAdjustment​Amount`|String|Total adjustment amount for the item.|50.0|
|`totalAmount`|String|Total amount for the item.|49.0|
|`totalListPrice`|String|Total list price for the item.|49.0|
|`totalPrice`|String|Total price for the item including adjustments but excluding taxes.|49.0|
|`totalTax`|String|Total tax for the item.|49.0|
|`unitAdjusted​Price`|String|Unit price, including tier level discounts, for the item. This value is informational only and isn’t used in pricing calculations.|50.0|
|`unitAdjusted​PriceWith​ItemAdj`|String|Unit price, including both tier and item level discounts, for the item.This value is informational only and isn’t used in pricing calculations.|61.0|
|`unitAdjustment​Amount`|String|Tier level adjustments made to the unit price for the item.This value is informational only and isn’t used in pricing calculations.|50.0|
|`unitItem​Adjustment​Amount`|String|Item level adjustments made to the unit price for the item.This value is informational only and isn’t used in pricing calculations.|61.0|

