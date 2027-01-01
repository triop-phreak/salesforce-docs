---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6dab552ff74c90f3a8a7b96312feeed5e2a589943652d308bdf34f1801b184bb
title: ConnectApi.OrderItemSummaryOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_item_summary_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7b5cf0d1d7d94c8382736b2e65f0554b9b0690195e093942e55108244e7084c
description: Details of an OrderItemSummary from a failed FulfillmentOrder in a create multiple fulfillment orders request.
---
# ConnectApi.OrderItemSummaryOutputRepresentation

Details of an OrderItemSummary from a failed FulfillmentOrder in a create multiple fulfillment orders request.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | List of errors specific to the OrderItemSummary, if any. | 50.0 |
| orderItemSummaryId | String | ID of the OrderItemSummary. | 50.0 |
| quantity | Double | Quantity of the OrderItemSummary. | 50.0 |