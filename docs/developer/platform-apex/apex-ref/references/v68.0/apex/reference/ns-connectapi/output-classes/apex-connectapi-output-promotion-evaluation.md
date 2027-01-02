---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d252ee63dcaef4cc3e890b9d9335fea10fd5669469882e0801eae3f474594add
title: ConnectApi.PromotionEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-promotion-evaluation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-evaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6630ac9fa7925a1dedf0596a909a4bf17aa99033927cb7b72a33e047f12ac4a2
products:
  - Salesforce Platform
---

# ConnectApi.PromotionEvaluation

Results of a promotion evaluation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cart`|[`ConnectApi.​PromotionCart`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart.md)|Cart and its items.|57.0|
|`coupons`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PromotionCoupon`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-coupon.md)>|Collection of coupon codes to enable promotions. A customer can apply a maximum of two coupons.|57.0|

**See Also**  


-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

