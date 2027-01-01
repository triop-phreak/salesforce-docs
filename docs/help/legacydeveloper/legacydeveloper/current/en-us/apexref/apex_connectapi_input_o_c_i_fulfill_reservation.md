---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c5a34eed64feae381ae7bd43be16f6af6b6ca2a91a79e9c1d84d23903ba173bd
title: ConnectApi.OCIFulfillReservationInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_fulfill_reservation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_fulfill_reservation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8d5e2b85432a7cb9db031f699799304bda1e6f855164283b4121ebbe7fd483f
description: A list of inventory reservations to fulfill.
---
# ConnectApi.OCIFulfillReservationInputRepresentation

A list of inventory reservations to fulfill.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| fulfillmentRecords | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIFulfillReservation​SingleInput​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_fulfill_reservation_single.htm "An inventory reservation to fulfill.")\> | A list of inventory reservations. The list can include up to 100 elements. | At least one element is required. | 51.0 |
| reservationId | String | The ID of the inventory reservation. | Optional | 58.0 |