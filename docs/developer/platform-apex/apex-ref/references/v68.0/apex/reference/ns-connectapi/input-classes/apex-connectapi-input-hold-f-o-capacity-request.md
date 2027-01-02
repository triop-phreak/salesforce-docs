---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9a6b2dd30df01ff9058c45a476822ed345feb3b3cf682932c9ada8b7629e03b
title: ConnectApi.HoldFOCapacityRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-hold-f-o-capacity-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-hold-f-o-capacity-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec2c9a66ddb40ebf4cbad21faa45d3a60e4f52f485b41217d3128de396d5fe5d
products:
  - Salesforce Platform
---

# ConnectApi.HoldFOCapacityRequestInputRepresentation

Request to hold fulfillment order capacity at one or more locations.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`allOrNothing`|Boolean|Controls whether a single failed request cancels all other requests in the list (`true`) or whether some requests can succeed if others fail (`false`). The default value is `false`.|Optional|55.0|
|`capacityRequests`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CapacityRequest​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-capacity-request.md)>|List of requests to hold fulfillment order capacity. Each request is for one fulfillment order at one location.|Required|55.0|

