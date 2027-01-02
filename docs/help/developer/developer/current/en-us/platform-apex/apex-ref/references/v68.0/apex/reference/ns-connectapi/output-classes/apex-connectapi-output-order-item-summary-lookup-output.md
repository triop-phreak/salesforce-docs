---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b363be48e8283976fb99376bc31372b86e9c55b381d1046b32c3b05ce38874df
title: ConnectApi.OrderItemSummaryLookupOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-lookup-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-lookup-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 831cf719d1f4a8bc23910169b038b00307d7849816578b447fbac7b3d9e34dd5
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummaryLookupOutput

Order item summary lookup output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentAggregates`|[`ConnectApi.OrderItemSummaryAdjustmentAggregates`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-adjustment-aggregates.md)|Adjustment aggregates for the order item summary.|58.0|
|`adjustments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderSummaryAdjustment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-adjustment.md)>|Adjustments associated with the order item summary.|58.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the order item summary record.|58.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of requested order item summary fields.|58.0|
|`id`|String|ID of the order item summary.|58.0|
|`product`|[`ConnectApi.OrderSummaryProductLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-product-lookup-output.md)|Details of the product associated with order item summary.|58.0|

