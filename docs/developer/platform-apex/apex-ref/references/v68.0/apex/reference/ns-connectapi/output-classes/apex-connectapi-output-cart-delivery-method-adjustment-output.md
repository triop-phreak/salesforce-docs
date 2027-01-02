---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 658d4de9083bfca60f0d5624fe1ced19e3e76188c4cfcdf0bd036b3a589e70e0
title: ConnectApi.PromotionCartDeliveryMethodAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-delivery-method-adjustment-output.md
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

