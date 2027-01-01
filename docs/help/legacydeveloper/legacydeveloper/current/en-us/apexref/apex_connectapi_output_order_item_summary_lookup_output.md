---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 77aa863afca0d8c2494f98cd4b77aa969007aa71086302c261ad123a31b94f2c
title: ConnectApi.OrderItemSummaryLookupOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_item_summary_lookup_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_lookup_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ab03d23b02a36d53777ee35ac114631d00b4592f4132fe2569467e76483c33a
description: Order item summary lookup output.
---
# ConnectApi.OrderItemSummaryLookupOutput

Order item summary lookup output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| adjustmentAggregates | [ConnectApi.OrderItemSummaryAdjustmentAggregates](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_adjustment_aggregates.htm "Adjustment aggregates associated with an order item summary.") | Adjustment aggregates for the order item summary. | 58.0 |
| adjustments | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.OrderSummaryAdjustment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_adjustment.htm "Adjustment associated with an order summary.")\> | Adjustments associated with the order item summary. | 58.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the order item summary record. | 58.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested order item summary fields. | 58.0 |
| id | String | ID of the order item summary. | 58.0 |
| product | [ConnectApi.OrderSummaryProductLookupOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_product_lookup_output.htm "Order summary product lookup output.") | Details of the product associated with order item summary. | 58.0 |