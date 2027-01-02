---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e012892a575a88c96ca19e67d03d4f07336af66807855050f62dba5e9e32e91
title: ConnectApi.LocationAvailabilityInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-location-availability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-location-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8798b272b3bdfb05ae92765d2dddd9125ccf43b42553b7436754542669220280
products:
  - Salesforce Platform
---

# ConnectApi.LocationAvailabilityInputRepresentation

The available quantity of a product at an inventory location.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`externalReferenceId`|String|The external reference ID of the inventory location.|Optional|51.0|
|`quantity`|Double|The available quantity of the product.|Required|51.0|
|`stockKeepingUnit`|String|The Stock Keeping Unit of the product.|Required|51.0|

