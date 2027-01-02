---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66cc1265f6e532df18e7759847e1a25742dc32da11caba279d2b2223ad8310ee
title: ConnectApi.OCITransferReservationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-transfer-reservation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-transfer-reservation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d82937d909d5f0c6fa7b215116cc401b821009c12e20e0c26f2081d150719ce
products:
  - Salesforce Platform
---

# ConnectApi.OCITransferReservationOutputRepresentation

Response to a request to transfer one or more inventory reservations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCITransferReservation​ErrorOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-transfer-reservation-error-output.md)>|Responses for the individual reservations in the transfer request.|51.0|
|`success`|Boolean|Indicates whether the request was successful.|51.0|

