---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a58452049927c32ce4146415eb7d72012a1ba55a021b24c02074064d53f062
title: ConnectApi.OCITransferReservationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-transfer-reservation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-transfer-reservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4281b03a1aa85ea06a832b95c0f61078bcf859c7ca13d8049de00b91834781b
products:
  - Salesforce Platform
---

# ConnectApi.OCITransferReservationInputRepresentation

A list of inventory reservation transfers and specifies whether a single failure cancels the entire list.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`allOrNothing​TransferId`|String|Controls whether a single failed transfer cancels all other transfers in the `transferRecords` list.<ul><li>To allow some transfers in the `transferRecords` list to succeed when others fail, don’t include this property.</li><li>To cancel all the transfers in the `transferRecords` list when any of them fail, set this property to a UUID. The ID must be unique, but isn’t otherwise used in this version.</li></ul>|Optional|51.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|58.0|
|`transferRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCITransferReservation​SingleInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-transfer-reservation-single.md)>|A list of inventory reservation transfers. The list can include up to 100 elements.|At least one element is required.|51.0|

