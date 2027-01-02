---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 015e2ac2f2e9eff0ad3b67f8227954bc78b382eefddfc59a819e4527d00f87ed
title: ConnectApi.OCICreateReservationSingleInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-create-reservation-single.md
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

