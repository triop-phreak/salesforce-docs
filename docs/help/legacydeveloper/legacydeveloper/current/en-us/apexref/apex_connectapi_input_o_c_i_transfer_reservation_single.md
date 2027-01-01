---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e8806ad67b802fa7d192c1395a452ece715133db7ab81694d19d186dd32cb1b9
title: ConnectApi.OCITransferReservationSingleInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_transfer_reservation_single.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_transfer_reservation_single.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf620e4106609a04d0d170d2ca51848affdd420472e589d10c1369a7f968848d
description: An inventory reservation transfer.
---
# ConnectApi.OCITransferReservationSingleInputRepresentation

An inventory reservation transfer.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| actionRequestId | String | A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed. | Required | 51.0 |
| externalRefId | String | The external reference ID of the location receiving the transfer. | Optional | 51.0 |
| fromLocationGroupIdentifier | String | The identifier of the location group sending the reservation. | The identifier for a sending location or location group, but not both, is required | 51.0 |
| fromLocationIdentifier | String | The identifier of the location sending the reservation. | The identifier for a sending location or location group, but not both, is required | 51.0 |
| ignoreAvailabilityCheck | Boolean | If true, force the transfer even if the receiving location doesn’t have sufficient available inventory. The default value is false. | Optional | 52.0 |
| quantity | Double | The quantity of inventory being transferred. | Required | 51.0 |
| reservationId | String | The ID of the inventory reservation. | Optional | 58.0 |
| stockKeepingUnit | String | The SKU of the product being transferred. | Required | 51.0 |
| toLocationGroupIdentifier | String | The identifier of the location group receiving the reservation. | The identifier for a receiving location or location group, but not both, is required | 51.0 |
| toLocationIdentifier | String | The identifier of the location receiving the reservation. | The identifier for a receiving location or location group, but not both, is required | 51.0 |