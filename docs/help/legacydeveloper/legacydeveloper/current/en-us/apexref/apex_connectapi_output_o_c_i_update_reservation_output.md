---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3afded902f6bc0ec7da23ca2f42c9642f0cb1f70db8c90129914d1f331e2eb1e
title: ConnectApi.OCIUpdateReservationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_update_reservation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_update_reservation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3c3ff4e4fc89ec819f234f530d60df2f71d3f86f08535ffc7232b3547d1dd3a
description: Result of an Omnichannel Inventory update request for reserved inventory.
---
# ConnectApi.OCIUpdateReservationOutputRepresentation

Result of an Omnichannel Inventory update request for reserved inventory.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| details | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.") [ConnectApi.OCIUpdateReservationSingleOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_update_reservation_single_output.htm "Details of an updated reservation for one product.") \[\] | Details for each product in the reservation. | 61.0 |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.") [ConnectApi.OCIUpdateReservationErrorOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_update_reservation_error_output.htm "Error output representation for the update inventory reservation.") \[\] | Any errors returned by the reservation update request. | 61.0 |
| reservationTime | String | The time when the reservation was updated. | 61.0 |
| success | Boolean | Indicates whether the reservation was successfully updated. | 61.0 |