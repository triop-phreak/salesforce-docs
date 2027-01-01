---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8083759f5a6b09297d2331bc06b388039bd1f2fa257194997436df26a8d93a93
title: ConnectApi.OCIFulfillReservationErrorOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_error_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_error_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00615a52214e39352e84979aa9bcaf91c31963efcb7e497229edf3c201c6af56
description: Response to a request to fulfill one inventory reservation.
---
# ConnectApi.OCIFulfillReservationErrorOutputRepresentation

Response to a request to fulfill one inventory reservation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| details | [ConnectApi.​OCIFulfillReservation​SingleOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_fulfill_reservation_single_output.htm "Details of a single fulfilled reservation.") | Details of the fulfilled reservation, if successful. | 51.0 |
| errorCode | String | Error code, if any. | 51.0 |
| message | String | Details of the error, if available. | 51.0 |