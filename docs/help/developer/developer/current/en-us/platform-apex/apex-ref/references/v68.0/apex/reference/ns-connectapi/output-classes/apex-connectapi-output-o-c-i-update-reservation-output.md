---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55cdd1c39b10232598335178c88be7bdd482f813070ce22cde2e7871c0b4941b
title: ConnectApi.OCIUpdateReservationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-update-reservation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-update-reservation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efcc2f6d8d69bdb1a56e3c1dffc6faecb5cc6298c2e42c96b28e86c090fa42c8
products:
  - Salesforce Platform
---

# ConnectApi.OCIUpdateReservationOutputRepresentation

Result of an Omnichannel Inventory update request for reserved inventory.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`details`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md) [ConnectApi.OCIUpdateReservationSingleOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-update-reservation-single-output.md) []|Details for each product in the reservation.|61.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md) [ConnectApi.OCIUpdateReservationErrorOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-update-reservation-error-output.md) []|Any errors returned by the reservation update request.|61.0|
|`reservationTime`|String|The time when the reservation was updated.|61.0|
|`success`|Boolean|Indicates whether the reservation was successfully updated.|61.0|

