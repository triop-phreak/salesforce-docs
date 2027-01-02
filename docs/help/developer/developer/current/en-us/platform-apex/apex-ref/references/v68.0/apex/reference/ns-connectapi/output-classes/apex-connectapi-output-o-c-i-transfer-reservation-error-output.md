---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15988bd019096703d294b707f898daf43c35be92c9c47e1004abb382a2433ee1
title: ConnectApi.OCITransferReservationErrorOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-transfer-reservation-error-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-transfer-reservation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1c62c55230d9d738e749a531007aad5e17bd9f592023a115b24aba880656bc9
products:
  - Salesforce Platform
---

# ConnectApi.OCITransferReservationErrorOutputRepresentation

Response to a request to fulfill one inventory reservation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`details`|[`ConnectApi.​OCITransferReservation​SingleOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-transfer-reservation-single-output.md)|Details of the transferred reservation, if successful.|51.0|
|`errorCode`|String|Error code, if any.|51.0|
|`message`|String|Details of the error, if available.|51.0|

