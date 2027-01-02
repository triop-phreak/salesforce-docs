---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e11c9dca4de94b8cae73d7b98eb934f62bdc57c0854c66cd1423f71508b1edf3
title: ConnectApi.DeliveryRoutingEngineOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-delivery-routing-engine-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-delivery-routing-engine-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85922ae9e43beb8f65e84db19f1025ca21c6f1a7b4464eab3fc11b4e726d0308
products:
  - Salesforce Platform
---

# ConnectApi.DeliveryRoutingEngineOutputRepresentation

Delivery routing engine output, including ranked routes and the best fulfillment locations for each SKU.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`bestLocations​PerStockKeepingUnit`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.BestLocationPerSKUOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-best-location-per-sku-output.md)>>|The best fulfillment locations for each SKU. The map key is the SKU string.|67.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|67.0|
|`routes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.RouteOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-route-output.md)>|Delivery routes ranked by score.|67.0|
|`success`|Boolean|Indicates whether the request succeeded.|67.0|

