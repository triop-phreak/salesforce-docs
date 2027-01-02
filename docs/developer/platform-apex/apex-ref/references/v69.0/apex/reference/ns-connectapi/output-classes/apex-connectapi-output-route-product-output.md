---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d49628cd641fb66572c4d00615288508d00b9a347fbb22cfa952d560cbb6dad
title: ConnectApi.RouteProductOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-route-product-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-route-product-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d17b04c91fcd85319181ff1970236aca6d45ef0aae218083a61544b616396568
products:
  - Salesforce Platform
---

# ConnectApi.RouteProductOutputRepresentation

A product allocated to a fulfillment location within a route, including its allocated quantity and score.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|67.0|
|`product`|String|The product's SKU.|67.0|
|`quantity`|Integer|The product quantity allocated to this location.|67.0|
|`success`|Boolean|Indicates whether the request succeeded.|67.0|
|`unitScore`|Double|The score for this product at this location.|67.0|

