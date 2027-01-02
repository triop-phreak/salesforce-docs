---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58c48d2125aaba1d3e1ee0b15d40f64eebc02f070afdf59d145c5c6070a689e2
title: ConnectApi.ScopedSearchResults
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-scoped-search-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-scoped-search-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e807244fba7cb4c011de487f9eac53e05a70816fadd76a285739daf230d97173
products:
  - Salesforce Platform
---

# ConnectApi.ScopedSearchResults

Keyword search results for an object.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`metadata`|[`ConnectApi.​ObjectMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-metadat.md)|All search metadata associated with the object.|63.0|
|`objectQueryInfo`|[`ConnectApi.​ObjectQueryInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-query-inf.md)|Query execution information for the object.|64.0|
|`queryId`|String|Unique identifier assigned to a search query to enable tracking usage and analysis of user interactions with search results.|65.0|
|`results`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-resul.md)>|Record results for the keyword search.|64.0|
|`searchObject`|[`ConnectApi.​SearchObject`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-objec.md)|Record results for the keyword search. In version 64.0 and later, use `results` for record results.|63.0 only|

**See Also**  


-   [find(objectApiName, request)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#findobjectapiname-request)

