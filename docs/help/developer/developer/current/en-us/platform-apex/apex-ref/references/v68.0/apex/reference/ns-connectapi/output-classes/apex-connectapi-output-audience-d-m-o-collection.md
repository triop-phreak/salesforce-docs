---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb6f304e6cff4994b3591f4c353af2204983e2f75b9ac4c88a139f1b4e353a68
title: ConnectApi.AudienceDMOCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-audience-d-m-o-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-d-m-o-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a10bbfb70c104a077c9bbfe67cd3e842ab689d99731a03d62924ef0ec1a1666e
products:
  - Salesforce Platform
---

# ConnectApi.AudienceDMOCollection

Represents a collection of Audience Data Model Object (DMO) records.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`batchSize`|Integer|Batch size|60.0|
|`data`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ActivationData`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-data.md)>|List of Audience DMO records.|60.0|
|`offset`|Integer|Start offset of the next batch.|60.0|

**See Also**  


-   [getActivationData(activationId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpaudiencedmo-static-methods.md#getactivationdataactivationid)

