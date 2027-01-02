---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7dc4e6ad4775f946120e2261acdfcd38933099f73a3b66b2271a6c0c36275d5
title: ConnectApi.DeliveryRoutingEngineInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-delivery-routing-engine.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-delivery-routing-engine.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b47f854f352664d5a714256029f2835e85f7ffcbba269ed2ad779efb4650c75a
products:
  - Salesforce Platform
---

# ConnectApi.DeliveryRoutingEngineInputRepresentation

Input for the Delivery Routing Engine, which retrieves routing rules to determine which fulfillment locations should fulfill products for a given delivery address.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`deliveryAddress`|[`ConnectApi.DeliveryAddressInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-delivery-address.md)|The destination address for delivery. Use a valid address format.<ul><li>Coordinates: latitude and longitude</li><li>Postal: country code and postal code</li><li>Geographic: country code, state, and city</li></ul>|Required|67.0|
|`excludeLocations`|[`ConnectApi.LocationListInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-location-list.md)|Locations that are excluded from routing consideration. Don't leave any identifier blank. The list can contain up to 100 items.|Optional|67.0|
|`fulfillmentCriteria​GroupName`|String|The name of the fulfillment criteria group used for routing.|Required|67.0|
|`locationGroupName`|String|The name of the location group where routing is happening.|Required|67.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.RoutingProductInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-routing-product.md)>|The list of products to route. Enter a value between 1 to 2,000 items.|Required|67.0|

