---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cf96ce18409af766b0b98d199fe525e2df49a7ff4aaabd102d56499c0c0dfd4
title: ConnectApi.OCITransferReservationSingleInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-transfer-reservation-single.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-transfer-reservation-single.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aeb816ecae6ddb14beb771ae19a8dac92c53eff5bb0c38cc17770395525b779
products:
  - Salesforce Platform
---

# ConnectApi.OCITransferReservationSingleInputRepresentation

An inventory reservation transfer.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionRequestId`|String|A UUID that identifies the request. Use the action request IDs in response data to identify which requests succeeded or failed.|Required|51.0|
|`externalRefId`|String|The external reference ID of the location receiving the transfer.|Optional|51.0|
|`fromLocationGroupIdentifier`|String|The identifier of the location group sending the reservation.|The identifier for a sending location or location group, but not both, is required|51.0|
|`fromLocationIdentifier`|String|The identifier of the location sending the reservation.|The identifier for a sending location or location group, but not both, is required|51.0|
|`ignoreAvailabilityCheck`|Boolean|If true, force the transfer even if the receiving location doesn’t have sufficient available inventory. The default value is false.|Optional|52.0|
|`quantity`|Double|The quantity of inventory being transferred.|Required|51.0|
|`reservationId`|String|The ID of the inventory reservation.|Optional|58.0|
|`stockKeepingUnit`|String|The SKU of the product being transferred.|Required|51.0|
|`toLocationGroupIdentifier`|String|The identifier of the location group receiving the reservation.|The identifier for a receiving location or location group, but not both, is required|51.0|
|`toLocationIdentifier`|String|The identifier of the location receiving the reservation.|The identifier for a receiving location or location group, but not both, is required|51.0|

