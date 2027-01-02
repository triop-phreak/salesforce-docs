---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b2312175edf4c55f8a9773c94d136536a062534a7f8f5ade5efbb91414d81fd
title: ConnectApi.PromotionCartAdjustmentGroupInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart-adjustment-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-adjustment-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 152b6c3e1ebbed29aa9fd5337d277f6ceb14ad0fe44544daf06e1d4004f00910
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartAdjustmentGroupInput

Cart adjustment group for a promotion.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`adjustmentBasis​Reference`|String|ID of the associated coupon, if applicable.|Optional|60.0|
|`adjustment​Description`|String|Description of the price adjustment.|Optional|60.0|
|`adjustmentType`|[`ConnectApi.​AdjustmentType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiadjustmenttype)|Type of price adjustment. Valid values are:<ul><li>`AdjustmentAmount`—The adjustment is a fixed amount.</li><li>`AdjustmentPercentage`—The adjustment is a percentage.</li></ul>|Required|60.0|
|`adjustmentValue`|String|Price value of the adjustment.|Optional|60.0|
|`baseAmount`|String|Total amount of the adjustment.|Optional|60.0|
|`cartId`|String|ID of the cart.|Required|60.0|
|`id`|String|ID of the cart adjustment group.|Required|60.0|
|`priceAdjustment​CauseId`|String|ID of the related promotion.|Optional|60.0|
|`priority`|Integer|Where in the sequence of adjustments this adjustment was applied.|Optional|60.0|

