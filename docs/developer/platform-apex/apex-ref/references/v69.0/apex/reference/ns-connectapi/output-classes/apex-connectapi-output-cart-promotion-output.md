---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd32402471750ee4cdc0e1e493bd12d48cd9bb2ae4f490ba5d86a2ef8b58489c
title: ConnectApi.CartPromotionOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-promotion-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-promotion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfd4bbb35d36089ed50d83831493f53c41c1407b5b8c02a1543334d44310f15d
products:
  - Salesforce Platform
---

# ConnectApi.CartPromotionOutputRepresentation

A promotion associated with a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentAmount`|String|Adjustment amount out of the promotion.|53.0|
|`couponCode`|String|Coupon code for a promotion. A coupon code is available only for manual promotions, not for automatic promotions.|54.0|
|`currencyIsoCode`|String|Currency ISO code associated with the cart.|57.0|
|`displayName`|String|Localized display name of the promotion.|52.0|
|`promotionId`|String|ID of the promotion.|53.0|
|`targetType`|[`ConnectApi.​CartPromotion​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartpromotiontype)|Promotion target type. Values are:<ul><li>`Cart`—Promotion targets a cart.</li><li>`Item`—Promotion targets an item in a cart.</li></ul>|53.0|
|`termsAndConditions`|String|Localized terms and conditions for the promotion.|53.0|

