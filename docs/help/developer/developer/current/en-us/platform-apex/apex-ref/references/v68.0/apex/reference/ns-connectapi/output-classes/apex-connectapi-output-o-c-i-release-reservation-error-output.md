---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc5baf9ecf633df7b1184981324acfdff9bc29203b5b69c1fefb343625dc2502
title: ConnectApi.OCIReleaseReservationErrorOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-release-reservation-error-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-release-reservation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0dd06fc18351e94a5798dbc35c277bfc18af89a71b1ddff7afa90193914e24b
products:
  - Salesforce Platform
---

# ConnectApi.OCIReleaseReservationErrorOutputRepresentation

Response to a request to release one inventory reservation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`details`|[`ConnectApi.​OCIReleaseReservation​SingleOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-release-reservation-single-output.md)|Details of the released reservation, if successful.|51.0|
|`errorCode`|String|Error code, if any.|51.0|
|`message`|String|Details of the error, if available.|51.0|

