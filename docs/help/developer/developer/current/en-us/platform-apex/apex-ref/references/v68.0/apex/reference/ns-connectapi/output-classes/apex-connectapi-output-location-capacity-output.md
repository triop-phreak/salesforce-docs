---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9fd8cdc68b70575c9d6fa35fc703dfd7e5fc9b154e52399bea3449b9a49bd60
title: ConnectApi.LocationCapacityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-location-capacity-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-location-capacity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebea89cd54104da55dba00449a57d9eba87b76f374608f5789c4488a035991b9
products:
  - Salesforce Platform
---

# ConnectApi.LocationCapacityOutputRepresentation

Fulfillment order capacity values for a location.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assigned`|Integer|Value of the location’s Assigned Fulfillment Order Count.|55.0|
|`capacity`|Integer|Value of the location’s Fulfillment Order Capacity. This property represents the location’s maximum capacity.|55.0|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error returned by the request, if any.|55.0|
|`heldCapacity`|Integer|Number of fulfillment orders that the location is holding capacity for.|55.0|
|`locationId`|String|ID of the location.|55.0|

