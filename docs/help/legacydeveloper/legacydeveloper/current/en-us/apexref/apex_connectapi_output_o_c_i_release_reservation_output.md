---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 62f56a8cbf8298878eb9a5196e05720be085efa90504f24fc051211b4c425688
title: ConnectApi.OCIReleaseReservationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_release_reservation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_release_reservation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8f4c585b0531aac7b31e035ca6df6a7ff0a5575e696789c91f35fb2d482c096
description: Response to a request to release one or more inventory reservations.
---
# ConnectApi.OCIReleaseReservationOutputRepresentation

Response to a request to release one or more inventory reservations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIReleaseReservation​ErrorOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_release_reservation_error_output.htm "Response to a request to release one inventory reservation.")\> | Responses for the individual reservations in the release request. | 51.0 |
| success | Boolean | Indicates whether the request was successful. | 51.0 |