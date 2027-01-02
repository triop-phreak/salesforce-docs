---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ffb5b4cde5bfbd55469861d46de43721bf9671b2fbc09f1209d32b26f6f7f5
title: ConnectApi.HoldFOCapacityInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-hold-f-o-capacity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-hold-f-o-capacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eab1a77024b8ce27ce0ae0b85f80e474ba7dc7e0edbe35ef92bf5f2e594e922
products:
  - Salesforce Platform
---

# ConnectApi.HoldFOCapacityInputRepresentation

Request to hold fulfillment order capacity at one or more locations. Can correspond to one action call.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`holdFOCapacity​Requests`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​HoldFOCapacity​RequestInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-hold-f-o-capacity-request.md)>|List of requests to hold fulfillment order capacity at one or more locations.|Required|55.0|

