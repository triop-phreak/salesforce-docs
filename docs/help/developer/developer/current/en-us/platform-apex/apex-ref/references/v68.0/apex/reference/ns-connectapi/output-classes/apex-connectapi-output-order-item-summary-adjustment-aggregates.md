---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e98bf56d32be606e43dde00a6272a21e180affbc340954bf32f818bfcc84bd79
title: ConnectApi.OrderItemSummaryAdjustmentAggregates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-adjustment-aggregates.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-adjustment-aggregates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26adb854a2afb0e76339a56d3b1a359819ea3b984de2dfcbfc0af319725d0606
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummaryAdjustmentAggregates

Adjustment aggregates associated with an order item summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`available`|Boolean|Indicates whether adjustment aggregates are available (`true`) or not (`false`).|55.0|
|`status`|[`ConnectApi.​OrderSummaryAdjustment​AggregatesStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummaryadjustmentaggregatesstatus)|Order summary adjustment aggregate job status. <ul><li>`Failed`—The adjustment aggregate data job for the order summary failed.</li><li>`InProgress`—The adjustment aggregate data job for the order summary is in progress.</li><li>`NotInitiated`—The adjustment aggregate data job for the order summary is not initiated.</li><li>`Submitted`—The adjustment aggregate data job for the order summary is submitted.</li></ul>|55.0|
|`totalLine​PromotionAmount`|String|Total of all line item promotions applied to this specific product.|55.0|
|`totalPromotion​DistAmount`|String|Total of all order level promotions applied to this specific product.|55.0|

