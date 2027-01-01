---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d2d947548caa061ea2f5dce1a2bc7cd21f0f97a69aec225f2d7c6a4a745b9319
title: ConnectApi.OCIReleaseReservationErrorOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_release_reservation_error_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_release_reservation_error_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1cce80b3ba169e2e7b645649cca3ef4c6f6db570431ecf765a7fd61d8f9cec7
description: Response to a request to release one inventory reservation.
---
# ConnectApi.OCIReleaseReservationErrorOutputRepresentation

Response to a request to release one inventory reservation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| details | [ConnectApi.​OCIReleaseReservation​SingleOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_release_reservation_single_output.htm "Details of a single released reservation.") | Details of the released reservation, if successful. | 51.0 |
| errorCode | String | Error code, if any. | 51.0 |
| message | String | Details of the error, if available. | 51.0 |