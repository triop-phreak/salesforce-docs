---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fa58d6d5bb902040c3dfda8338b80efc2b81339f3898e6ac7beb5c20556e183
title: ConnectApi.ConfirmHeldFOCapacityRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-confirm-held-f-o-capacity-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-confirm-held-f-o-capacity-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89ee58f9d8bdb41bcf09d0321b5dde5587794bff10b42a61e331dd9f2687b784
products:
  - Salesforce Platform
---

# ConnectApi.ConfirmHeldFOCapacityRequestInputRepresentation

Request to confirm held fulfillment order capacity at one or more locations.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`allOrNothing`|Boolean|Controls whether a single failed request cancels all other requests in the list (`true`) or whether some requests can succeed if others fail (`false`). The default value is `false`.|Optional|55.0|
|`capacityRequests`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CapacityRequest​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-capacity-request.md)>|List of requests to confirm held fulfillment order capacity. Each request is for one fulfillment order assigned to one location.|Required|55.0|

