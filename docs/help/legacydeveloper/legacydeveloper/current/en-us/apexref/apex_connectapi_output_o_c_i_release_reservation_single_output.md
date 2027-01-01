---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5c46e3caca92dfab6405d5b16ab201702e56e9c7d6c471eeb866165c640256e2
title: ConnectApi.OCIReleaseReservationSingleOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_release_reservation_single_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_release_reservation_single_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80c6efbc99492b3c9056edf8a468caf818430280f80386f3c9642c29d7a7969b
description: Details of a single released reservation.
---
# ConnectApi.OCIReleaseReservationSingleOutputRepresentation

Details of a single released reservation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| actionRequestId | String | The UUID that identifies the original release reservation request. | 51.0 |
| externalRefId | String | The external reference ID of the location that released the reservation. | 51.0 |
| locationGroupIdentifier | String | The identifier of the location group that released the reservation. | 51.0 |
| locationIdentifier | String | The identifier of the location that released the reservation. | 51.0 |
| quantity | Double | The released quantity. | 51.0 |
| stockKeepingUnit | String | The SKU of the released product. | 51.0 |