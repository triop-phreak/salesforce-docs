---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c6b0e7af79a7820726a4de839171ec849b22109639393d3f91a66ecadb338135
title: ConnectApi.DistributePickedQuantitiesOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_distribute_picked_quantities_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distribute_picked_quantities_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa35c99a3642f72a50d15cdbf6fdf4e904c5c92a720db47ac7e05b326a1f975f
description: Output representation of where the quantities were distributed in orders and any remaining quantity
---
# ConnectApi.DistributePickedQuantitiesOutputRepresentation

Output representation of where the quantities were distributed in orders and any remaining quantity

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fullyDistributed​OrdersList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.OrderQuantitiesOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_quantities_output.htm "Output groupings of items in an order")\> | Orders that have all quantities distributed. | 58.0 |
| notDistributed​OrdersList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.OrderQuantitiesOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_quantities_output.htm "Output groupings of items in an order")\> | Orders that have no quantities available after distribution. | 58.0 |
| partially​Distributed​OrdersList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.OrderQuantitiesOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_quantities_output.htm "Output groupings of items in an order")\> | Orders that have partially distributed quantities after distribution. | 58.0 |
| quantities​RemainingList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ItemQuantityOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_item_quantity_output.htm "The quantity for a specific item")\> | Quantities remaining after the distribution. | 58.0 |