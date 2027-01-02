---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a4e76f4929ca86102547ce8731601f62953d556efa4cfb8a0b04b8dcc1d29ba
title: ConnectApi.PromotionApproachingDiscount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-promotion-approaching-discount.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-approaching-discount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 733dc1fe77f2ddfea1e9e4c3f9e1c3cc6e9b56a62cbecc7eec7ce7819779b7d6
products:
  - Salesforce Platform
---

# ConnectApi.PromotionApproachingDiscount

Qualifier for a promotion with an approaching discount.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`promotionId`|String|ID of the promotion with an approaching discount.|Required|64.0|
|`qualifyingAmount`|String|Qualifying amount when promotion is applied.|Required|64.0|
|`qualifying​ProductTotal`|String|Qualifying product total.|Required|64.0|
|`targetType`|`ConnectApi.TargetType`|Target type of a promotion discount.<ul><li>`Shipping`—Promotion discounts shipping amount.</li><li>`Transaction`—Promotion discounts total transaction amount.</li></ul>|Required|64.0|

