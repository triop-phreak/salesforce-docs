---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc98671fe95ac7f7adb12d6eb2b7549072a5c00c89d6ea7316a7331ce05dfe65
title: ConnectApi.OrderSummaryAdjustmentAggregates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-summary-adjustment-aggregates.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-adjustment-aggregates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 353d6e980cc7c821a646c94ed3cb1db91ccf433557322fe62f038384ac82435f
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryAdjustmentAggregates

Adjustment aggregates associated with an order summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`available`|Boolean|Indicates if adjustment aggregate values are available (`true`) or not (`false`).|55.0|
|`status`|[`ConnectApi.​OrderSummaryAdjustment​AggregatesStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummaryadjustmentaggregatesstatus)|Order summary adjustment aggregate job status. Values are:<ul><li>`Failed`—The adjustment aggregate data job for the order summary failed.</li><li>`InProgress`—The adjustment aggregate data job for the order summary is in progress.</li><li>`NotInitiated`—The adjustment aggregate data job for the order summary is not initiated.</li><li>`Submitted`—The adjustment aggregate data job for the order summary is submitted.</li></ul>|55.0|
|`totalDelivery​PromotionDistAmount`|String|Total distributed delivery promotion amounts associated with an order summary.|55.0|
|`totalDelivery​PromotionLineAmount`|String|Total delivery promotion line amounts associated with an order summary.|55.0|
|`totalDelivery​Promotion​TotalAmount`|String|Total delivery promotion amount associated with an order summary.|55.0|
|`totalProduct​PromotionDistAmount`|String|Total distributed product promotion amounts associated with an order summary.|55.0|
|`totalProduct​PromotionLineAmount`|String|Total product promotion line amount associated with an order summary.|55.0|
|`totalProduct​Promotion​TotalAmount`|String|Total product promotion amount associated with an order summary.|55.0|

