---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3ccb7b543f9547d24f89208f07d3cc59a9db639d958751a94de5410fc0092990
title: ConnectApi.OrderSummaryRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9e535d88a2664d0c70de7ecba615fb3b0212f767f1d35ddc8b1546adf06822c
description: Order summary.
---
# ConnectApi.OrderSummaryRepresentation

Order summary.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| adjustmentAggregates | [ConnectApi.​OrderSummary​AdjustmentAggregates](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_adjustment_aggregates.htm "Adjustment aggregates associated with an order summary.") | Adjustment aggregates associated with the order summary. | 55.0 |
| createdDate | Datetime | Created date of the order summary. | 51.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested order summary fields. | 51.0 |
| orderNumber | String | Order number of the order summary. | 51.0 |
| orderSummaryId | String | ID of the order summary. | 51.0 |
| orderedDate | Datetime | Ordered date of the order summary. | 51.0 |
| ownerId | String | ID of the owner of the order summary. | 51.0 |
| status | String | Status of the order summary. | 51.0 |
| totalAmount | String | Total amount of the order summary. | 51.0 |

#### See Also

- [ConnectApi.OrderSummaryCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_collection.htm "Collection of order summaries.")