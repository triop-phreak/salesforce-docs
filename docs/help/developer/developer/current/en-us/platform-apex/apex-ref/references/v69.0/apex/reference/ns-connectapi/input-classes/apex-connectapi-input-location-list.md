---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a1e78d6a735f4a2c256dcefb09bf6ea30d9f6b609f67edcb767d41cfad58511
title: ConnectApi.LocationListInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-location-list.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-location-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 961f7d14a7ed921c2ab4d1109d692baeb81899686dc4863f6a4934f74d06a8cb
products:
  - Salesforce Platform
---

# ConnectApi.LocationListInputRepresentation

A list of location identifiers used to specify locations excluded from routing consideration.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`locations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|The list of location identifiers to exclude. Don't leave any identifier blank. The list can contain up to 100 items.|Required|67.0|

