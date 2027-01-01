---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 25acc00854e441051a48c6bca0d2dc5898d771af7cf5c8ca69bd1aa487c3d528
title: ConnectApi.OCILocationAvailabilityOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_location_availability_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_location_availability_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c640041373ff7552cf466772439a3184c87b465a79f659b0ed0f8a2d60ef1030
description: A set of inventory availability data for one inventory location.
---
# ConnectApi.OCILocationAvailabilityOutputRepresentation

A set of inventory availability data for one inventory location.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| inventoryRecords | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIInventoryRecord​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_inventory_record_output.htm "Inventory availability data for a product.")\> | A list of availability data for individual products at this location. | 51.0 |
| locationIdentifier | String | The identifier of the location. | 51.0 |