---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20a00eabb67daa2faaff24f738d708483056fa32b959d71f63e0a4d51b8d5548
title: ConnectApi.OCIReleaseReservationSingleOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-release-reservation-single-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-release-reservation-single-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a103428f9b7cba100d78049318e799bca162dd14f7ed118d3b4ec40c796af899
products:
  - Salesforce Platform
---

# ConnectApi.OCIReleaseReservationSingleOutputRepresentation

Details of a single released reservation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionRequestId`|String|The UUID that identifies the original release reservation request.|51.0|
|`externalRefId`|String|The external reference ID of the location that released the reservation.|51.0|
|`locationGroupIdentifier`|String|The identifier of the location group that released the reservation.|51.0|
|`locationIdentifier`|String|The identifier of the location that released the reservation.|51.0|
|`quantity`|Double|The released quantity.|51.0|
|`stockKeepingUnit`|String|The SKU of the released product.|51.0|

