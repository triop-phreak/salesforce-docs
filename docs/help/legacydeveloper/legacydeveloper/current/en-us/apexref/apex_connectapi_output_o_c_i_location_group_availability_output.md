---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e3330bc457899db623b7f46eb4d1930e7bceafaca4b814f4ab954b95edc76a8f
title: ConnectApi.OCILocationGroupAvailabilityOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_location_group_availability_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_location_group_availability_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d56ccab33519c8c1e296aca3510697a16d6ce27f6bc2e55257e355004ae2025
description: A set of inventory availability data for one inventory location group.
---
# ConnectApi.OCILocationGroupAvailabilityOutputRepresentation

A set of inventory availability data for one inventory location group.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| inventoryRecords | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIInventoryRecord​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_inventory_record_output.htm "Inventory availability data for a product.")\> | A list of availability data for individual products. The data combines the quantities for all locations belonging to this location group. | 51.0 |
| locationGroup​Identifier | String | The identifier of the location group. | 51.0 |