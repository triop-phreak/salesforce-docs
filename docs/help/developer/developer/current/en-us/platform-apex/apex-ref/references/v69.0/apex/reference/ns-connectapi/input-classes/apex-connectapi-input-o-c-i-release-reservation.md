---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ffe16bd6f7c6b6a21c46d62eeb14a4660f01e3553f7419475da9ad3b27b5308
title: ConnectApi.OCIReleaseReservationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-release-reservation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-release-reservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e916ee02ad9409fcd657704d3abf37ab23ed8cb1c153dcac88de12e4bbcf8f48
products:
  - Salesforce Platform
---

# ConnectApi.OCIReleaseReservationInputRepresentation

Details of one or more inventory reservations to release.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`releaseRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIReleaseReservation​SingleInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-release-reservation-single.md)>|List of inventory reservations to release. The list can include up to 100 elements.|At least one element is required.|51.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|58.0|
| | | | | |

