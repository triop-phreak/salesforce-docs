---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af6ad11c57e461f4aa3b17f1c2483cf7e925c97b0553162b9fecf78648b6a7b3
title: ConnectApi.OCIFulfillReservationErrorOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-fulfill-reservation-error-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-fulfill-reservation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38c06e96f5dce9cb44ab92e89ded5d44764693d23e43d985abafbafc463560b6
products:
  - Salesforce Platform
---

# ConnectApi.OCIFulfillReservationErrorOutputRepresentation

Response to a request to fulfill one inventory reservation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`details`|[`ConnectApi.​OCIFulfillReservation​SingleOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-fulfill-reservation-single-output.md)|Details of the fulfilled reservation, if successful.|51.0|
|`errorCode`|String|Error code, if any.|51.0|
|`message`|String|Details of the error, if available.|51.0|

