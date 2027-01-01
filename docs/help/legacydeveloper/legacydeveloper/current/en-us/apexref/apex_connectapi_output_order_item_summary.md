---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: df4ea40a9834edf37133c90eada6e2ef67b4d99802b79bebc15e35000db4556c
title: ConnectApi.OrderItemSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_item_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18cd9067f5a0a0651b553d19da4f20aaaa3ed543c74e294669ac92e3e6aaa81f
description: Order item summary.
---
# ConnectApi.OrderItemSummary

Order item summary.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| adjustmentAggregates | [ConnectApi.​OrderItemSummary​AdjustmentAggregates](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_adjustment_aggregates.htm "Adjustment aggregates associated with an order item summary.") | Adjustment aggregates associated with an order item summary. | 55.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of fields from order item summary and other related objects that were queried. | 51.0 |
| orderItem​SummaryId | String | ID of the order item summary. | 51.0 |
| orderSummaryId | String | ID of the order summary. | 51.0 |
| product | [ConnectApi.​OrderItemSummary​Product](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_product.htm "Product item mapped to the order item summary.") | Associated product item information. | 51.0 |

#### See Also

- [ConnectApi.OrderItemSummaryCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_collection.htm "Collection of order item summaries.")