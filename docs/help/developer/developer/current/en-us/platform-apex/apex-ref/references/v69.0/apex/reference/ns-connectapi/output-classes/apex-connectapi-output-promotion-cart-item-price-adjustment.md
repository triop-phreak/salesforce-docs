---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91428d716af918e2fcc7e80330c6076d5e0db4608c629b7494df4ce4db527b80
title: ConnectApi.PromotionCartItemPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart-item-price-adjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart-item-price-adjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7db59031cbbe0c998cd5f396d60868492155924265d6cdce97c454bf72aa503c
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartItemPriceAdjustment

Price adjustments applied to a cart item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentAmount​Scope`|[`ConnectApi.​AdjustmentAmount​Scope`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiadjustmentamountscope)|Values are:<ul><li>`Total`—The adjustment scope is the total price.</li><li>`Unit`—The adjustment scope is the unit price.</li><li>`UnproratedTotal`—The adjustment scope is the unprorated total price.</li></ul>|57.0|
|`adjustmentBasis​Reference`|String|ID of the associated coupon, if applicable.|57.0|
|`adjustment​Description`|String|Description of the adjustment.|57.0|
|`adjustmentTarget​Type`|[`ConnectApi.​CartPromotionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartpromotiontype)|Values are:<ul><li>`Total`—The adjustment scope is the total price.</li><li>`Unit`—The adjustment scope is the unit price.</li><li>`UnproratedTotal`—The adjustment scope is the unprorated total price.</li></ul>|57.0|
|`adjustmentType`|[`ConnectApi.​AdjustmentType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiadjustmenttype)|Values are:<ul><li>`Total`—The adjustment scope is the total price.</li><li>`Unit`—The adjustment scope is the unit price.</li><li>`UnproratedTotal`—The adjustment scope is the unprorated total price.</li></ul>|57.0|
|`adjustmentValue`|String|Value of the price adjustment.|57.0|
|`baseAmount`|String|Total adjustment amount.|57.0|
|`cartAdjustment​GroupId`|String|ID of the associated cart adjustment group.|57.0|
|`cartItemId`|String|ID of the associated cart item.|57.0|
|`id`|String|ID of the cart item price adjustment.|57.0|
|`priceAdjustment​CauseId`|String|ID of the associated promotion.|57.0|
|`priority`|Integer|Where in the sequence of adjustments this adjustment was applied.|57.0|

**See Also**  


-   [ConnectApi.PromotionCartItem](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart-item.md)
-   [ConnectApi.PromotionCart](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart.md)
-   [ConnectApi.PromotionEvaluation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-evaluation.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

