---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 801ab595dc766d900a78792659d3c0a89b1ba1b123882651b2bd2c897d1a1dda
title: ConnectApi.OCIFulfillReservationSingleInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-fulfill-reservation-single.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-fulfill-reservation-single.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08f70dba7ed6cf643ab12bf404f41df12ef4fd0f5d7fdb037a2c33c2172c2212
products:
  - Salesforce Platform
---

# ConnectApi.OCIFulfillReservationSingleInputRepresentation

An inventory reservation to fulfill.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionRequestId`|String|A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed.|Required|51.0|
|`externalRefId`|String|The external reference ID of the location that’s fulfilling the reservation.|Optional|51.0|
|`locationIdentifier`|String|The identifier of the location that’s fulfilling the reservation.|Required|51.0|
|`quantity`|Double|The quantity being fulfilled.|Required|51.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|58.0|
|`stockKeepingUnit`|String|The SKU of the product being fulfilled.|Required|51.0|

