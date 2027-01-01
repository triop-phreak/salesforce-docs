---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e81bc0d9dd150865dee32ab727d85b7b29fd1d1df66d3ee036b200cfbad1321f
title: ConnectApi.OCIFulfillReservationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d16f2026c3f1ca3c59d197bcf036335acc680048a69ceb96a49a6fbe0c0303d3
description: Response to a request to fulfill one or more inventory reservations.
---
# ConnectApi.OCIFulfillReservationOutputRepresentation

Response to a request to fulfill one or more inventory reservations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIFulfillReservation​ErrorOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_error_output.htm "Response to a request to fulfill one inventory reservation.")\> | Responses for the individual reservations in the fulfillment request. | 51.0 |
| success | Boolean | Indicates whether the request was successful. | 51.0 |