---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 376f2ed1acef66f958b7db3ad05679c7db617a3df75d763590d7e48485409fa7
title: ConnectApi.OCICreateReservationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_create_reservation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_create_reservation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c363b2a820da84107b13c46f5ceeb7888d9d04813c736ef8d29abeb6c0273d7
description: Result of an Omnichannel Inventory reservation creation request.
---
# ConnectApi.OCICreateReservationOutputRepresentation

Result of an Omnichannel Inventory reservation creation request.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| details | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCICreateReservation​SingleOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_create_reservation_single_output.htm "Details of an inventory reservation for one product.")\> | Details for each product in the reservation. | 51.0 |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCICreateReservation​ErrorOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_create_reservation_error_output.htm "Error returned from an attempt to create an Omnichannel Inventory reservation.")\> | Any errors returned by the reservation request. | 51.0 |
| expirationTime | String | The time at which the reservation would expire. | 51.0 |
| reservationTime | String | The time when the reservation was recorded. | 51.0 |
| success | Boolean | Indicates whether the reservation was successfully created. | 51.0 |