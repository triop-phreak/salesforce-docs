---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3ae2bfb49849e34e1597f9b552a333a73a37a7e51c9f176f1c07ac7ff5a2de9
title: ConnectApi.ReleaseHeldFOCapacityRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-release-held-f-o-capacity-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-release-held-f-o-capacity-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98548c398755adca7a64aeb172849cca22d8c844946343c270d3988706154615
products:
  - Salesforce Platform
---

# ConnectApi.ReleaseHeldFOCapacityRequestInputRepresentation

Request to release held fulfillment order capacity at one or more locations.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`allOrNothing`|Boolean|Controls whether a single failed request cancels all other requests in the list (`true`) or whether some requests can succeed if others fail (`false`). The default value is `false`.|Optional|55.0|
|`capacityRequests`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CapacityRequest​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-capacity-request.md)>|List of requests to release held fulfillment order capacity. Each request is for capacity for one fulfillment order held at one location.|Required|55.0|

