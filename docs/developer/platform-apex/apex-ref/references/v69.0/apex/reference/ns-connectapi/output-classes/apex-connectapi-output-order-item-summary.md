---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e808e7ce765358dffef0a22e8d9de86494b6c9776e303cf3f3b548547cb2244
title: ConnectApi.OrderItemSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0d55b153578a14a4a3d61ad3697cb90d78da630096205d37292b2af82abc557
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummary

Order item summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentAggregates`|[`ConnectApi.​OrderItemSummary​AdjustmentAggregates`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-adjustment-aggregates.md)|Adjustment aggregates associated with an order item summary.|55.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of fields from order item summary and other related objects that were queried.|51.0|
|`orderItem​SummaryId`|String|ID of the order item summary.|51.0|
|`orderSummaryId`|String|ID of the order summary.|51.0|
|`product`|[`ConnectApi.​OrderItemSummary​Product`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-product.md)|Associated product item information.|51.0|

**See Also**  


-   [ConnectApi.OrderItemSummaryCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-collection.md)

