---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5662902afdb3cf2454f29c8d473832ae5ebabff9bf4d69cb95ea7c0de19ffa7f
title: ConnectApi.OrderQuantitiesOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_quantities_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_quantities_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c0de959dbeceae27c98ee19ad838e4daba7b9d6d7637788968098be49cbdd05
description: Output groupings of items in an order
---
# ConnectApi.OrderQuantitiesOutputRepresentation

Output groupings of items in an order

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| externalOrderId | String | String representation of the grouping of SKUs. | 58.0 |
| itemQuantities | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[\>ConnectApi.ItemQuantityOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_item_quantity_output.htm "The quantity for a specific item")\> | List of items and quantities. | 58.0 |