---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34da378c4a12af49ede943d190ba5901792f637f44ba95e755bf97b1a6b74c24
title: ConnectApi.ConfirmHeldFOCapacityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-confirm-held-f-o-capacity-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-confirm-held-f-o-capacity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7319a2bb4dd9576f699b1ed0214bdc5c87f80bfaaff5eba84f9aaac8a1d81df6
products:
  - Salesforce Platform
---

# ConnectApi.ConfirmHeldFOCapacityOutputRepresentation

Response to a request to confirm held fulfillment order capacity at one or more locations. Can correspond to one action call.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`confirmHeldFO​CapacityResponses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ConfirmHeldFO​CapacityResponse​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-confirm-held-f-o-capacity-response-output.md)>|List of responses to the requests to confirm held fulfillment order capacity at one or more locations.|55.0|

