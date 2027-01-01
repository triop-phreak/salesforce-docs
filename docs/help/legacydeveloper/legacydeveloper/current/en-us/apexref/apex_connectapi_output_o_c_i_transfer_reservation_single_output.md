---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b1d9b52728d65cefe0199be9b121e176b91c4a7809e7b28f1f7c8c9fc9f32846
title: ConnectApi.OCITransferReservationSingleOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_transfer_reservation_single_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_transfer_reservation_single_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b22a18af6ba1eeb6883abd85482492a020735852ac0b3488cafb7d1556b140c
description: Details of a single transferred reservation.
---
# ConnectApi.OCITransferReservationSingleOutputRepresentation

Details of a single transferred reservation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| actionRequestId | String | The UUID that identifies the original transfer reservation request. | 51.0 |
| externalRefId | String | The external reference ID of the location that received the reservation. | 51.0 |
| fromLocationGroupIdentifier | String | The identifier of the location group that sent the reservation. | 51.0 |
| fromLocationIdentifier | String | The identifier of the location that sent the reservation. | 51.0 |
| ignoreAvailabilityCheck | Boolean | Whether this call ignored availability data at the location that received the reservation. | 52.0 |
| quantity | Double | The quantity of transferred inventory. | 51.0 |
| stockKeepingUnit | String | The SKU of the transferred product. | 51.0 |
| toLocationGroupIdentifier | String | The identifier of the location group that received the reservation. | 51.0 |
| toLocationIdentifier | String | The identifier of the location that received the reservation. | 51.0 |