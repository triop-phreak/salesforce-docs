---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 11b89dbba0a568f8964d3da31960cbea1eeda4869c181a5664f723692a351e33
title: ConnectApi.OrderDeliveryGroupSummaryLookupOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_delivery_group_summary_lookup_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_delivery_group_summary_lookup_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45fdbb5bb94fe7422489873043f07fc2a12db114a4fd22d0398e4e70d8d6c63e
description: Order delivery group summary lookup output.
---
# ConnectApi.OrderDeliveryGroupSummaryLookupOutput

Order delivery group summary lookup output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the order delivery group summary record. | 58.0 |
| deliveryMethod | [ConnectApi.OrderDeliveryMethodLookupOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_delivery_method_lookup_output.htm "Order delivery method lookup output.") | Delivery method associated with order the delivery group summary. | 58.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")[ConnectApi.RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested order delivery group summary fields. | 58.0 |
| id | String | ID of the order delivery group summary. | 58.0 |
| lineItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.OrderSummaryLookupOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_lookup_output.htm "Order summary lookup output.")\> | Line items associated with the order delivery group summary. | 58.0 |