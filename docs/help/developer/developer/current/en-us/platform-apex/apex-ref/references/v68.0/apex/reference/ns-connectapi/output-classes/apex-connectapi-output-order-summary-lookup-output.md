---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5851eaf378262f4fcef6b7f6ed53a0179d2b701ebe979cf9eda64a7b3a79d03
title: ConnectApi.OrderSummaryLookupOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-summary-lookup-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-lookup-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2870ea040cb684424d49583034a203b07bd751292428f60c170ed1dc1465f1da
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryLookupOutput

Order summary lookup output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentAggregates`|[`ConnectApi.OrderSummaryAdjustmentAggregates`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-adjustment-aggregates.md)|Adjustment aggregates associated with the order summary.|58.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the order summary.|58.0|
|`deliveryGroups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderDeliveryGroupSummaryLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-delivery-group-summary-lookup-output.md)>|Delivery groups associated with the order summary.|58.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of requested order summary fields.|58.0|
|`id`|String|ID of the order summary.|58.0|
|`orderNumber`|String|Reference number of the order summary.|58.0|
|`status`|String|Status associated with the order summary.|58.0|

