---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0330956ca77bcda34b20fcc8558bb74eab44b82cfbf85f4c0592b85b85ddba
title: ConnectApi.OrderShipmentItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-shipment-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-shipment-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3986c36e6238e47fa8688f8ff5adeac5c230c91d6ea0abff8dadd895578e9a5
products:
  - Salesforce Platform
---

# ConnectApi.OrderShipmentItem

Shipment item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of requested fields.|52.0|
|`orderItemSummaryId`|String|ID of the order item summary.|52.0|
|`product`|[`ConnectApi.​OrderItem​SummaryProduct`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-product.md)|Product mapped to an order item summary.|52.0|
|`productId`|String|ID of the product.|52.0|
|`quantity`|Double|Quantity of the product.|52.0|
|`shipmentId`|String|ID of the shipment.|52.0|
|`shipmentItemId`|String|ID of the shipment item.|52.0|

