---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e65658bec6e61ddc53b8ec7a344ffa6a71a22278980a886a03ba215fa0e4920
title: ConnectApi.OCIReleaseReservationSingleInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-release-reservation-single.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-release-reservation-single.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 399a5339b441ced3421086d8919f42d09ade3cb99dd310e514303f216920878e
products:
  - Salesforce Platform
---

# ConnectApi.OCIReleaseReservationSingleInputRepresentation

A single inventory reservation to release.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionRequestId`|String|A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed.|Required|51.0|
|`externalRefId`|String|The external reference ID of the location or location group that has the reservation.|Optional|51.0|
|`locationGroupIdentifier`|String|The identifier of the location group that has the reservation.|The identifier for a location or location group, but not both, is required.|51.0|
|`locationIdentifier`|String|The identifier of the location that has the reservation.|The identifier for a location or location group, but not both, is required.|51.0|
|`quantity`|Double|The quantity of reserved inventory to release.|Required|51.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|58.0|
|`stockKeepingUnit`|String|The SKU of the product to release.|Required|51.0|

