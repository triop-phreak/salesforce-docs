---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 93cd04b4edd7e0d208d7732abb57b00152129abf3eee9d4ec4dbc40b86d319d1
title: ConnectApi.OrderSummaryLookupOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_summary_lookup_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_lookup_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ea0633d2eaf229d7612a5b7ab765659b37a24248762dbbe1ffecfabd8f3d488
description: Order summary lookup output.
---
# ConnectApi.OrderSummaryLookupOutput

Order summary lookup output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| adjustmentAggregates | [ConnectApi.OrderSummaryAdjustmentAggregates](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_adjustment_aggregates.htm "Adjustment aggregates associated with an order summary.") | Adjustment aggregates associated with the order summary. | 58.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the order summary. | 58.0 |
| deliveryGroups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.OrderDeliveryGroupSummaryLookupOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_delivery_group_summary_lookup_output.htm "Order delivery group summary lookup output.")\> | Delivery groups associated with the order summary. | 58.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested order summary fields. | 58.0 |
| id | String | ID of the order summary. | 58.0 |
| orderNumber | String | Reference number of the order summary. | 58.0 |
| status | String | Status associated with the order summary. | 58.0 |