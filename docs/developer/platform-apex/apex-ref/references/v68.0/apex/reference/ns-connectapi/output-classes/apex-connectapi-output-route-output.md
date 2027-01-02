---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb2f9129a9a72cc9f4de58239bfb35913d35578d197cbd9a6251b5c4360c4cd2
title: ConnectApi.RouteOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-route-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-route-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ab85111a3e34ee0a6df6771a7ac72524ae7ba13cade1ea57d55c714c3c104c6
products:
  - Salesforce Platform
---

# ConnectApi.RouteOutputRepresentation

A single possible fulfillment route, including its aggregated score and the locations that make up the route.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|67.0|
|`locations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.RouteLocationOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-route-location-output.md)>|The fulfillment locations that make up this route.|67.0|
|`success`|Boolean|Indicates whether the request succeeded.|67.0|
|`totalScore`|Double|The aggregated score for this route.|67.0|

