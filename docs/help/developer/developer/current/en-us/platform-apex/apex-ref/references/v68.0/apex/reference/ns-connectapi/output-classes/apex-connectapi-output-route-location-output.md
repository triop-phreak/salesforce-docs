---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb731479cb73c317f9e7df3a383e28061f2785fbd7087704ed4ffd0b8d844af8
title: ConnectApi.RouteLocationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-route-location-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-route-location-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3491bfcee861060da5036bda72fb44e792761f9f776f689fc53363280dbccce8
products:
  - Salesforce Platform
---

# ConnectApi.RouteLocationOutputRepresentation

A fulfillment location within a route, including the products fulfilled from that location.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|67.0|
|`location`|String|The location's ID.|67.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.RouteProductOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-route-product-output.md)>|Products fulfilled from this location.|67.0|
|`success`|Boolean|Indicates whether the request succeeded.|67.0|

