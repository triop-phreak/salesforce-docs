---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 64e70e76db20fd1dda09f07a03c51155cc65ba37ad09275f9f0d278843eed04f
title: ConnectApi.OCIReleaseReservationInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_release_reservation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_release_reservation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa4c53397dcec6cf43d5e804a9c8b1d9c061f5736b4994719c3444a2a24f0b1e
description: Details of one or more inventory reservations to release.
---
# ConnectApi.OCIReleaseReservationInputRepresentation

Details of one or more inventory reservations to release.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| releaseRecords | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIReleaseReservation​SingleInput​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_release_reservation_single.htm "A single inventory reservation to release.")\> | List of inventory reservations to release. The list can include up to 100 elements. | At least one element is required. | 51.0 |
| reservationId | String | The ID of the inventory reservation. | Optional | 58.0 |
|  |  |  |  |  |