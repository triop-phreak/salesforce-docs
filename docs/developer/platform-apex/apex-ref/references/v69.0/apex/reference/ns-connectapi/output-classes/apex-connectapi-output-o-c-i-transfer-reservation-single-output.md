---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d200ef5ba84b1178bbb748b4c116b41ef75dd2902ccad60b56983cd110d8f743
title: ConnectApi.OCITransferReservationSingleOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-transfer-reservation-single-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-transfer-reservation-single-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a8df004fcf6196715eb7933aca5bfce794b1badb163211a355670171cdb9bb1
products:
  - Salesforce Platform
---

# ConnectApi.OCITransferReservationSingleOutputRepresentation

Details of a single transferred reservation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionRequestId`|String|The UUID that identifies the original transfer reservation request.|51.0|
|`externalRefId`|String|The external reference ID of the location that received the reservation.|51.0|
|`fromLocationGroupIdentifier`|String|The identifier of the location group that sent the reservation.|51.0|
|`fromLocationIdentifier`|String|The identifier of the location that sent the reservation.|51.0|
|`ignoreAvailabilityCheck`|Boolean|Whether this call ignored availability data at the location that received the reservation.|52.0|
|`quantity`|Double|The quantity of transferred inventory.|51.0|
|`stockKeepingUnit`|String|The SKU of the transferred product.|51.0|
|`toLocationGroupIdentifier`|String|The identifier of the location group that received the reservation.|51.0|
|`toLocationIdentifier`|String|The identifier of the location that received the reservation.|51.0|

