---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d348d31ab1d7264a9bd79d257b190b83d6633898289fd549e24d15d1b4defe91
title: ConnectApi.OCIUpdateReservationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-update-reservation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-update-reservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 358f52dccd068560891b5f66dd417a675c26679a2b041010b4ace78a696ed0e9
products:
  - Salesforce Platform
---

# ConnectApi.OCIUpdateReservationInputRepresentation

Data to update one or more Omnichannel Inventory item reservations.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionRequestId`|String|Unique and idempotent action request ID. Use in response data to identify which requests succeeded or failed.|Required|61.0|
|`allowPartialReservations`|Boolean|When true, if the system can’t update the entire reservation, then it attempts to update a partial reservation.|Optional|61.0|
|`externalRefId`|String|External reference ID.|Optional|61.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|61.0|
|`reservationTime`|String|The time the reservation was updated. Example: 2020-07-24T21:13:00Z.|Optional|61.0|
|`updateAllOrNothingRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)|Controls whether a single failed request updates all other requests in the list (true) or whether some requests can succeed if others fail (false). The default value is false.|Optional|61.0|
|`updateRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md) [ConnectApi.OCIUpdateReservationSingleInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-update-reservation-single.md) []|A list of product quantities and locations or location groups. The list can have up to 100 elements.|At least one element is required|61.0|

