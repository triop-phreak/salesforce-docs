---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 537f19b1cab99c397598b453ff01ba2ca0a02ed8f16c6bd02e35ac52d355f858
title: ConnectApi.OCICreateReservationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-create-reservation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-create-reservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69f79b3a0612f667a525a3c7c93ba3442eac9aed3d12fa4b8796f9c0954d08a4
products:
  - Salesforce Platform
---

# ConnectApi.OCICreateReservationInputRepresentation

Data to reserve inventory at one or more Omnichannel Inventory locations or location groups.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionRequestId`|String|A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed. If the `OmnichannelInventoryService` class's `createReservation` method is called, the actionRequestId is used for the reservationId.|Required|51.0|
|`allowPartial​Reservations`|Boolean|When true, if the system can’t create the entire reservation, then it attempts to create a partial reservation.|Optional|51.0|
|`createRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCICreateReservation​SingleInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-create-reservation-single.md)>|A list of product quantities and locations or location groups. The list can include up to 100 elements.|At least one element is required|51.0|
|`expirationSeconds`|Integer|A length of time in seconds. If the reservation isn’t fulfilled within this amount of time after the `reservationTime`, then it expires. The maximum value is 14400.|Optional|51.0|
|`externalRefId`|String|External reference ID.|Optional|51.0|
|`reservationTime`|String|The time at which to record the reservation. Example: 2020-07-24T21:13:00Z|Optional|51.0|

