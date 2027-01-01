---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b7927c76770e3f3581b7141efffb02a5d9ff975155f9c0e72edbe971e8d50312
title: ConnectApi.OCITransferReservationErrorOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_transfer_reservation_error_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_transfer_reservation_error_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d0714cac305c3597c2854c24470f7f5246933c0ac6c10e429bb3e6b5a786b7b
description: Response to a request to fulfill one inventory reservation.
---
# ConnectApi.OCITransferReservationErrorOutputRepresentation

Response to a request to fulfill one inventory reservation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| details | [ConnectApi.​OCITransferReservation​SingleOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_transfer_reservation_single_output.htm "Details of a single transferred reservation.") | Details of the transferred reservation, if successful. | 51.0 |
| errorCode | String | Error code, if any. | 51.0 |
| message | String | Details of the error, if available. | 51.0 |