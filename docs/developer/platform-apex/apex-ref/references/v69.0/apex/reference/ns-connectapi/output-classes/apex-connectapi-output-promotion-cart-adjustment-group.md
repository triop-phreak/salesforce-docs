---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0446540c1998e402cb4c84d5b33795ba0093f8e49a5bab218724ab844135abd
title: ConnectApi.PromotionCartAdjustmentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart-adjustment-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart-adjustment-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfcb088f9d01b125ef4a0847e29ccf566d180b4ae386761fa6b1a41a49a49bc1
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartAdjustmentGroup

Adjustment group associated with a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentBasis​Reference`|String|ID of the associated coupon, if applicable.|57.0|
|`adjustment​Description`|String|Description of the adjustment.|57.0|
|`adjustmentType`|[`ConnectApi.​AdjustmentType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiadjustmenttype)|Values are:<ul><li>`AdjustmentAmount`—The adjustment is a fixed amount.</li><li>`AdjustmentPercentage`—The adjustment is a percentage.</li></ul>|57.0|
|`adjustmentValue`|String|Price value of the adjustment.|57.0|
|`baseAmount`|String|Total amount of the adjustment.|57.0|
|`cartId`|String|ID of the cart.|57.0|
|`id`|String|ID of the cart adjustment group.|57.0|
|`priceAdjustment​CauseId`|String|ID of the related promotion.|57.0|
|`priority`|Integer|Where in the sequence of adjustments this adjustment was applied.|57.0|

**See Also**  


-   [ConnectApi.PromotionCart](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart.md)
-   [ConnectApi.PromotionEvaluation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-evaluation.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

