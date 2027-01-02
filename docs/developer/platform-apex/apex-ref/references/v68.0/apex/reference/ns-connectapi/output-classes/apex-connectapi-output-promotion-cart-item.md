---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5a7a568a01fb93c00b6d892fcac00f896d54fc322b20ed73cc6c89d913c3575
title: ConnectApi.PromotionCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 469d69a5a5ff0c61572244a88a8a1cc663752eeddacb7572faa741edfced85ad
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartItem

A cart item and its adjustments.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartDelivery​GroupId`|String|ID of the associated cart delivery group.|57.0|
|`cartId`|String|ID of the associated cart.|57.0|
|`cartItemPrice​Adjustments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PromotionCartItemPriceAdjustment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart-item-price-adjustment.md)>|List of price adjustments applied to the cart item.|57.0|
|`id`|String|ID of the cart item.|57.0|
|`itemDescription`|String|Description of the cart item.|57.0|
|`itemName`|String|Name of the cart item.|57.0|
|`listPrice`|String|Unit list price of the cart item.|57.0|
|`product2Id`|String|ID of the product.|57.0|
|`quantity`|String|Quantity of the cart item.|57.0|
|`salesPrice`|String|Unit sales price of the cart item.|57.0|
|`sku`|String|Stock keeping unit of the cart item.|57.0|
|`totalAdjustment​BaseAmount`|String|Total adjustment amount for the cart item.|57.0|
|`totalLine​BaseAmount`|String|Total amount for the cart item, based on sales price and quantity, not including adjustments.|57.0|
|`totalList​BaseAmount`|String|Total amount for the cart item, based on list price and quantity, not including adjustments.|57.0|
|`totalNetAmount`|String|Total amount for the cart item, based on list price and quantity, including adjustments.|57.0|
|`type`|[`ConnectApi.​CartItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemtype)|Values are:<ul><li>`Bonus`—A bonus product.</li><li>`Gift`—A gift product.</li></ul>|57.0|

**See Also**  


-   [ConnectApi.PromotionCart](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart.md)
-   [ConnectApi.PromotionEvaluation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-evaluation.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

