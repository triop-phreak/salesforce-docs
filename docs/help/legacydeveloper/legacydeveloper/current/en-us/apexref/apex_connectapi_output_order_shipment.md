---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c31b6b26bc361c94559baf3556eac48fe6b9078ac585981ce06d6389344c6cd9
title: ConnectApi.OrderShipment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_shipment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_shipment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27b03bb46fd396d62f25fce3cc02488011cd6bb2d945454828ac1de4a6e12d84
description: Order shipment.
---
# ConnectApi.OrderShipment

Order shipment.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| expectedDeliveryDate | Datetime | Expected delivery date for the shipment. | 52.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested fields. | 52.0 |
| orderSummaryId | String | ID of the order summary. | 52.0 |
| shipmentId | String | ID of the shipment. | 52.0 |
| shipmentNumber | String | Number of the shipment. | 52.0 |
| status | String | Status of the shipment. | 52.0 |

#### See Also

- [ConnectApi.OrderShipmentCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_shipment_collection.htm "Collection of order shipments.")