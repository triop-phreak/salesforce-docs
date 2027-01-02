---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48e12288802872988c968e8b06104429ab49645c90352abd5f3dd6ecb127b5e2
title: ConnectApi.DeliveryAddressInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-delivery-address.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-delivery-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51551138e9d93f85125812c365774c7de6934c69927890100f7faeb21b3b092d
products:
  - Salesforce Platform
---

# ConnectApi.DeliveryAddressInputRepresentation

Delivery address.

While each field is optional, at least one combination (latitude and longitude, country and postal code, or city, state, and country) must be included. The fields can't be left empty.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`city`|String|City in the state for the delivery address.|Optional|63.0|
|`country`|String|Country code for the delivery address.|Optional|63.0|
|`latitude`|Double|Latitude for the delivery address.|Optional|63.0|
|`longitude`|Double|Longitude for the delivery address.|Optional|63.0|
|`postalCode`|String|Postal code of the delivery address.|Optional|63.0|
|`state`|String|State in the country for the delivery address.|Optional|63.0|

