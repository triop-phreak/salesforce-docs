---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9ae432864407b57ab470b32ac6d3c5ed0e56a877112e243e6d9162f8e7af1290
title: ConnectApi.OCIReleaseReservationSingleInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_release_reservation_single.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_release_reservation_single.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a53fdb57a2948aaecc69233ca8ed89898deecda0d5cffa639faeb2477190667
description: A single inventory reservation to release.
---
# ConnectApi.OCIReleaseReservationSingleInputRepresentation

A single inventory reservation to release.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| actionRequestId | String | A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed. | Required | 51.0 |
| externalRefId | String | The external reference ID of the location or location group that has the reservation. | Optional | 51.0 |
| locationGroupIdentifier | String | The identifier of the location group that has the reservation. | The identifier for a location or location group, but not both, is required. | 51.0 |
| locationIdentifier | String | The identifier of the location that has the reservation. | The identifier for a location or location group, but not both, is required. | 51.0 |
| quantity | Double | The quantity of reserved inventory to release. | Required | 51.0 |
| reservationId | String | The ID of the inventory reservation. | Optional | 58.0 |
| stockKeepingUnit | String | The SKU of the product to release. | Required | 51.0 |