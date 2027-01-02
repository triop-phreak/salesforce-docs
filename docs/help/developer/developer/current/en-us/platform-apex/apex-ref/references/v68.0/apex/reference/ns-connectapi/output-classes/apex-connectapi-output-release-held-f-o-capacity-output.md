---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4928a341517fe95db9355f8b6cb6447e66b46fe4cbb783a11c07e7a077825128
title: ConnectApi.ReleaseHeldFOCapacityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-release-held-f-o-capacity-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-release-held-f-o-capacity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f1b6f266cea52e2134f32d3412b8af54b8257b7dd4dbb1372e806b0afe3ee1f
products:
  - Salesforce Platform
---

# ConnectApi.ReleaseHeldFOCapacityOutputRepresentation

Response to a request to confirm held fulfillment order capacity at one or more locations. Can correspond to one action call.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`releaseHeldFO​CapacityResponses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ReleaseHeldFO​CapacityResponse​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-release-held-f-o-capacity-response-output.md)>|List of responses to the requests to confirm held fulfillment order capacity at one or more locations.|55.0|

