---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5962220deda5b482ea3f11b954edc9f581d0a8967e4dea4c22724bfa3605c1e6
title: ConnectApi.PromotionBonusProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-bonus-product-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bonus-product-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac0e95cc18b6e7876b482944e42beb8822fcab23d94e7913c8c62a30f68b9986
products:
  - Salesforce Platform
---

# ConnectApi.PromotionBonusProduct

Bonus product for a promotion.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentBasis​Reference`|String|ID of the associated coupon, if applicable.|58.0|
|`bonusProductId`|String|ID of the bonus product.|58.0|
|`causeId`|String|ID of the related promotion.|58.0|
|`qualifyingItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Promotion​CartItemKey`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-key-output.md)>|List of qualifying cart items and their related quantity.|58.0|

