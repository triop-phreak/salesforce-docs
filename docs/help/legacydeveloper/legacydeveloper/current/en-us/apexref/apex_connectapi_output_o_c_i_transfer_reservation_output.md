---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 31fd764bba31d5da27823a0cfc953d29a3eec13403f8eee1c228d4a160dab4df
title: ConnectApi.OCITransferReservationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_transfer_reservation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_transfer_reservation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4f0cd822b89c17f80a5652a1476e042c79287c5af11c3fe85afc78f99607cc9
description: Response to a request to transfer one or more inventory reservations.
---
# ConnectApi.OCITransferReservationOutputRepresentation

Response to a request to transfer one or more inventory reservations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCITransferReservation​ErrorOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_transfer_reservation_error_output.htm "Response to a request to fulfill one inventory reservation.")\> | Responses for the individual reservations in the transfer request. | 51.0 |
| success | Boolean | Indicates whether the request was successful. | 51.0 |