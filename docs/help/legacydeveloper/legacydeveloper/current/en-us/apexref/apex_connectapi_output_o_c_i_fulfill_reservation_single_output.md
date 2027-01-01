---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: fdad2932c831deaa3fd71546394da50845c539dbd2068b45b3526adaec6c4e37
title: ConnectApi.OCIFulfillReservationSingleOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_single_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_single_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ae5a5c9771657d6a29f5ca99b1fd0752d050324f5d869a6c5d7bf88bc86aa78
description: Details of a single fulfilled reservation.
---
# ConnectApi.OCIFulfillReservationSingleOutputRepresentation

Details of a single fulfilled reservation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| actionRequestId | String | The UUID that identifies the original fulfill reservation request. | 51.0 |
| externalRefId | String | The external reference ID of the location that fulfilled the reservation. | 51.0 |
| locationIdentifier | String | The identifier of the location that fulfilled the reservation. | 51.0 |
| quantity | Double | The fulfilled quantity. | 51.0 |
| stockKeepingUnit | String | The SKU of the fulfilled product. | 51.0 |