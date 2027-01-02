---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a9d007214266d00b91c3f95b774d627596951ac84cb4dd0d6c129370171f14
title: ConnectApi.PromotionCartItemInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-promotion-cart-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-cart-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f65f819110fc5654a75aa0828dfa2e5f54ac77b291379a8f371baa0165166501
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartItemInput

Item in a cart during promotion evaluation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cartDelivery​GroupId`|String|ID of the cart delivery group.|Required when evaluating shipping promotions|57.0|
|`cartId`|String|ID of the cart.|Optional|57.0|
|`id`|String|ID of the cart item. Must be unique across all items in the cart.|Required|57.0|
|`itemDescription`|String|Description of the cart item.|Optional|57.0|
|`itemName`|String|Name of the cart item.|Optional|57.0|
|`listPrice`|String|List price of the cart item.|Optional|57.0|
|`product2Id`|String|Product ID of the cart item.|Required if `sku` isn’t specified|57.0|
|`quantity`|String|Number of items in the cart.|Required|57.0|
|`salesPrice`|String|Sales price of the cart item. This is the price per quantity and the value used to compute the discount. If `salesPrice` and `totalLineBaseAmount` are specified, `totalLineBaseAmount` is used.|Required if `totalLineBaseAmount` isn’t specified|57.0|
|`sku`|String|Stock keeping unit (SKU) of the cart item.|Required if `product2Id` isn’t specified|57.0|
|`subType`|`ConnectApi.​CartItemSubType`|Subtype of item in a cart.Possible values are: <ul><li>`Bonus`—A bonus product.</li><li>`Gift`—A gift product.</li></ul>|Optional|64.0|
|`totalLineBase​Amount`|String|Total amount for the cart item, equal to sales price multiplied by quantity. This value is used to compute the discount. If `salesPrice` and `totalLineBaseAmount` are specified, `totalLineBaseAmount` is used.|Required if `salesPrice` isn’t specified|57.0|
|`totalListBase​Amount`|String|Total amount for the cart item based on list price and quantity.|Optional|57.0|
|`type`|[`ConnectApi.​CartItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemtype)|Values are:<ul><li>`DeliveryCharge`</li><li>`Product`</li></ul>|Required when evaluating shipping promotions|57.0|

**See Also**  


-   [ConnectApi.PromotionCartInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-promotion-cart.md)
-   [ConnectApi.PromotionEvaluateInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-promotion-evaluate.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

