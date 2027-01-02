---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37fe24c0e29813bc0b562390736ee514540b7b452f800af670a47c8b58cfbf30
title: ConnectApi.SearchResultGroups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-search-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15905a918e17cd17f0909d77f9c9bc4641a62ba79c8515061ba1a9c51dd67a1d
products:
  - Salesforce Platform
---

# ConnectApi.SearchResultGroups

Results of searching objects using keywords.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`metadata`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ObjectMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-metadat.md)>|All related metadata associated with the objects found in the results.|63.0|
|`queryInfo`|[`ConnectApi.​QueryInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-inf.md)|Search query execution information.|64.0|
|`resultGroups`|[`ConnectApi.​SearchResultGroup`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-result-grou.md)|Record results from a keyword search.|64.0|
|`searchObjects`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchObject`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-objec.md)>|Record results for the keyword search grouped by object. In version 64.0 and later, use `resultGroups` for record results.|63.0 only|

**See Also**  


-   [findAndGroup(q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#findandgroupq)
-   [findAndGroup(q, configurationName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#findandgroupq-configurationname)
-   [findAndGroup(q, configurationName, highlights)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#findandgroupq-configurationname-highlights)

