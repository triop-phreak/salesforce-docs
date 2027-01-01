---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 98a7f6b0d6564c1b7188fac1495cdda54fcd2ec18ea78c46c6ea526ebcfb2ff0
title: ConnectApi.CommerceQuoteLineItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_quote_line_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_quote_line_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf2f1d085f2ee084b6df270385bb6fca1df0fbaeaf85a8a0d7c8a6432715d007
description: Representation of the quote line item summary lookup.
---
# ConnectApi.CommerceQuoteLineItem

Representation of the quote line item summary lookup.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordFieldRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_recordField.htm "HTML (New Window)")\> | Record field containing the quote line item details. | 66.0 |
| id | String | ID of the quote line item. | 66.0 |
| product | [ConnectApi.BuyerProductSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_buyer_product_summary.htm "Representation of the buyer's product summary.") | Details of buyer's product summary for the line item. | 66.0 |