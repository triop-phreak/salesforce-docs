---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ec830ffd6f035c897c2545851c9468d37af89c0d356d975e124a8a1b942dd20
title: ConnectApi.OCIUpdateReservationSingleInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-c-i-update-reservation-single.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-c-i-update-reservation-single.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1579e1b5f7bfc109b63611fe709237d944201d08176165f8385276ca7379f6d3
products:
  - Salesforce Platform
---

# ConnectApi.OCIUpdateReservationSingleInputRepresentation

Data to update one Omnichannel Inventory reservation item.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`locationGroupIdentifier`|String|Identifier of the location group where the inventory is reserved.|Either locationGroupIdentifier or locationIdentifier are required, but not both|61.0|
|`locationIdentifier`|String|Identifier of the location where the inventory is reserved.|Either locationGroupIdentifier or locationIdentifier are required, but not both|61.0|
|`quantity`|Double|The quantity of the product to update.|Required|61.0|
|`stockKeepingUnit`|String|The SKU of the product to update.|Required|61.0|

