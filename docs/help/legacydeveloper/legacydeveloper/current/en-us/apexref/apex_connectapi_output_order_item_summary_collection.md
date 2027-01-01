---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b2f6b681cd228f6fa79a78a9adb4c85495c524023d97ed2597a5d8ba324261c7
title: ConnectApi.OrderItemSummaryCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_item_summary_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6475255633c0a55285126c2be52516f5d93a98209f3ff8929043133c6750dfcd
description: Collection of order item summaries.
---
# ConnectApi.OrderItemSummaryCollection

Collection of order item summaries.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token identifying the current page of items. | 51.0 |
| currentPageUrl | String | URL to the current page of items. | 51.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OrderItemSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary.htm "Order item summary.")\> | Collection of order item summaries. | 51.0 |
| nextPageToken | String | Token identifying the next page of items. | 51.0 |
| nextPageUrl | String | URL to the next page of items. | 51.0 |
| previousPageToken | String | Token identifying the previous page of items. | 51.0 |
| previousPageUrl | String | URL to the previous page of items. | 51.0 |