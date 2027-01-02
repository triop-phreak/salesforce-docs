---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db6dcb5abba99cd35cd62d840bc392b6e7e673ff0f6da45ae30681f4a197c539
title: ConnectApi.OCICreateReservationSingleInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-create-reservation-single.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-create-reservation-single.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e170ba3e13e654e0afe0a3c949d8427f031ee85e08a67659caec3841f469da0
products:
  - Salesforce Platform
---

# ConnectApi.OCICreateReservationSingleInputRepresentation

A quantity of a product and an Omnichannel Inventory location or location group at which to reserve it.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`locationGroupIdentifier`|String|Identifier of the location group at which to reserve inventory.|Either locationGroupIdentifier or locationIdentifier is required, but not both|51.0|
|`locationIdentifier`|String|Identifier of the location at which to reserve inventory.|Either locationGroupIdentifier or locationIdentifier is required, but not both|51.0|
|`quantity`|Double|The quantity of the product to reserve.|Required|51.0|
|`stockKeepingUnit`|String|The SKU of the product to reserve.|Required|51.0|

