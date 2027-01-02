---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f572d75221b08e2f945dec96249f886e838dbbf1d030991be2908044acdca205
title: ConnectApi.OCIFulfillReservationSingleOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-fulfill-reservation-single-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-fulfill-reservation-single-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fdc65cb4c2133705af4fe9379c8f649838767a683865c83aa1424d2c6aabfb9
products:
  - Salesforce Platform
---

# ConnectApi.OCIFulfillReservationSingleOutputRepresentation

Details of a single fulfilled reservation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionRequestId`|String|The UUID that identifies the original fulfill reservation request.|51.0|
|`externalRefId`|String|The external reference ID of the location that fulfilled the reservation.|51.0|
|`locationIdentifier`|String|The identifier of the location that fulfilled the reservation.|51.0|
|`quantity`|Double|The fulfilled quantity.|51.0|
|`stockKeepingUnit`|String|The SKU of the fulfilled product.|51.0|

