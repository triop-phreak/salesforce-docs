---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03e52ae6674b8ca245244a2017471bf9345c2a63d3ca00b2c071da050b6fe145
title: ConnectApi.OCIFulfillReservationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-fulfill-reservation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-fulfill-reservation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05af0f2a5088dfe4fbb3d7844145446b8052b22f42df24882cfc55870add4fa3
products:
  - Salesforce Platform
---

# ConnectApi.OCIFulfillReservationOutputRepresentation

Response to a request to fulfill one or more inventory reservations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIFulfillReservation​ErrorOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-fulfill-reservation-error-output.md)>|Responses for the individual reservations in the fulfillment request.|51.0|
|`success`|Boolean|Indicates whether the request was successful.|51.0|

