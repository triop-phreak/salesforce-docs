---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 365aa493705ad3f0a5a5cff1b77525d7013cee188d8e8e1b7aa33c4869297f97
title: ConnectApi.PromotionCartDeliveryMethodAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-delivery-method-adjustment-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-delivery-method-adjustment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aded5191fa979ce9b8d09079b2db7e51874a6e6875759a3a4c8b5f44ec28a49
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartDeliveryMethodAdjustment

Adjustment for a cart delivery method in a promotion.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentType`|String|Type of price adjustment. Valid values are:<ul><li>`AdjustmentAmount`—The adjustment is a fixed amount.</li><li>`AdjustmentPercentage`—The adjustment is a percentage.</li></ul>|60.0|
|`adjustmentValue`|String|Price value of the adjustment.|60.0|
|`baseAmount`|String|Price value of the adjustment.|60.0|
|`priceAdjustment​CauseId`|String|ID of the related promotion.|60.0|
|`priority`|Integer|Where in the sequence of adjustments this adjustment was applied.|60.0|

