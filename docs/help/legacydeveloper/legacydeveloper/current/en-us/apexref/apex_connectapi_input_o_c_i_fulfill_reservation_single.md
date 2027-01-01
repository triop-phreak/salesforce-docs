---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a9a3bf3a49306e52dc24667b71781767593e9f74291db39b1bd79b9898f5746f
title: ConnectApi.OCIFulfillReservationSingleInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_fulfill_reservation_single.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_fulfill_reservation_single.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b333f8f28cc6b6d3ce2c9bcca37d54a8c503fd3dec23af5ec547fe05550ee90
description: An inventory reservation to fulfill.
---
# ConnectApi.OCIFulfillReservationSingleInputRepresentation

An inventory reservation to fulfill.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| actionRequestId | String | A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed. | Required | 51.0 |
| externalRefId | String | The external reference ID of the location that’s fulfilling the reservation. | Optional | 51.0 |
| locationIdentifier | String | The identifier of the location that’s fulfilling the reservation. | Required | 51.0 |
| quantity | Double | The quantity being fulfilled. | Required | 51.0 |
| reservationId | String | The ID of the inventory reservation. | Optional | 58.0 |
| stockKeepingUnit | String | The SKU of the product being fulfilled. | Required | 51.0 |