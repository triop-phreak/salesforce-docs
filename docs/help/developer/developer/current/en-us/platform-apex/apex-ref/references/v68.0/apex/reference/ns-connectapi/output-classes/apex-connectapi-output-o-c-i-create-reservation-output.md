---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 352d84232241361cc4b8022846d65b5582b24cd7ca3558573aa531e6d408537c
title: ConnectApi.OCICreateReservationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-create-reservation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-create-reservation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33bd89b38b1835aa93cf8156b3d636a70a87e443ed6ffa379984ae8eaf553f96
products:
  - Salesforce Platform
---

# ConnectApi.OCICreateReservationOutputRepresentation

Result of an Omnichannel Inventory reservation creation request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`details`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCICreateReservation​SingleOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-create-reservation-single-output.md)>|Details for each product in the reservation.|51.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCICreateReservation​ErrorOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-create-reservation-error-output.md)>|Any errors returned by the reservation request.|51.0|
|`expirationTime`|String|The time at which the reservation would expire.|51.0|
|`reservationTime`|String|The time when the reservation was recorded.|51.0|
|`success`|Boolean|Indicates whether the reservation was successfully created.|51.0|

