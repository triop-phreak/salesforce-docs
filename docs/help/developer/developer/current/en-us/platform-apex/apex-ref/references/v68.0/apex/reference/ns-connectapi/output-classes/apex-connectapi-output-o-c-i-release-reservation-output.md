---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f37735bbbb8d4780d84582a18dd26bad4b2ed418b11f15599f4292ffa49536c
title: ConnectApi.OCIReleaseReservationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-release-reservation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-release-reservation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7084580c26d74237b0fde31c22db236175109c95a63ef981a1c97509afb73336
products:
  - Salesforce Platform
---

# ConnectApi.OCIReleaseReservationOutputRepresentation

Response to a request to release one or more inventory reservations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIReleaseReservation​ErrorOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-release-reservation-error-output.md)>|Responses for the individual reservations in the release request.|51.0|
|`success`|Boolean|Indicates whether the request was successful.|51.0|

