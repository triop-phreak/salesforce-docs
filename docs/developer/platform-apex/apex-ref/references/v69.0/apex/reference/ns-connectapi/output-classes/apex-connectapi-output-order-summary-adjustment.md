---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce2f6902d67d45c5649f59cd9d39d070639ac266a612f511159c82fcaa29524c
title: ConnectApi.OrderSummaryAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-summary-adjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-adjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f3ebaddebb238061d4c64ddd6ec2a5b4efab1855ab44718b68bb0602b912bee
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryAdjustment

Adjustment associated with an order summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`amount`|String|Amount associated with the adjustment.|53.0|
|`basisReferenceDisplayName`|String|Display name for secondary cause of the adjustment (for example, Null or the CouponCode that’s associated with a Coupon)|54.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the adjustment.|53.0|
|`displayName`|String|Display name for the primary cause of the adjustment (for example, Display name of the Promotion)|53.0|
|`targetType`|[`ConnectApi.OrderSummaryAdjustmentTargetType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummaryadjustmenttargettype)|Type of price adjustment in promotions. Values are:<ul><li>`SplitLine`—Price adjustment on an order item.</li><li>`Header`—Price adjustment on the entire order.</li></ul>|56.0|
|`type`|String|Type of adjustment (for example, Promotion, Other).|53.0|

**See Also**  


-   [ConnectApi.OrderSummaryAdjustmentCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-order-summary-adjustment-collection.md)
-   [ConnectApi.OrderItemSummaryAdjustmentList](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-adjustment-list.md)

