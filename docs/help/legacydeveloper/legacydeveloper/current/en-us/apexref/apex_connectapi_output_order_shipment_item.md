---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c2b59a785624865affb94344ea7a27cef26a193a0219cdc9c2eccf9bde99f0ce
title: ConnectApi.OrderShipmentItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_shipment_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_shipment_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bf33f092dba9be8bb7e8714c9f77cc2da833dfb9b6c10a68dc2a527f7a74b00
description: Shipment item.
---
# ConnectApi.OrderShipmentItem

Shipment item.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested fields. | 52.0 |
| orderItemSummaryId | String | ID of the order item summary. | 52.0 |
| product | [ConnectApi.​OrderItem​SummaryProduct](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_product.htm "Product item mapped to the order item summary.") | Product mapped to an order item summary. | 52.0 |
| productId | String | ID of the product. | 52.0 |
| quantity | Double | Quantity of the product. | 52.0 |
| shipmentId | String | ID of the shipment. | 52.0 |
| shipmentItemId | String | ID of the shipment item. | 52.0 |