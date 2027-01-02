---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00f21475bae5b372984351245a191f7f3a769f9aaaaf5d82bedf5a067d0a9347
title: ConnectApi.OCIFulfillReservationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-fulfill-reservation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-fulfill-reservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72f65042eea1c42cff6296847993179e119ecf0a3db560ebe256132ed48f3f26
products:
  - Salesforce Platform
---

# ConnectApi.OCIFulfillReservationInputRepresentation

A list of inventory reservations to fulfill.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fulfillmentRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIFulfillReservation​SingleInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-fulfill-reservation-single.md)>|A list of inventory reservations. The list can include up to 100 elements.|At least one element is required.|51.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|58.0|

