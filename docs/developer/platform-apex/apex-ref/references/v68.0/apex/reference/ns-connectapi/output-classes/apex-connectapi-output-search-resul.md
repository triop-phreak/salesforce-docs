---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a803a87a26293410101e147fb081aa552c2b2f47345c8cecc599bd36fb0d01ab
title: ConnectApi.SearchResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-search-resul.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-resul.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5b697a9333c773ffe70c357ba3206a423a9ed7ef391b9763efabf80d32e9b18
products:
  - Salesforce Platform
---

# ConnectApi.SearchResult

Results from searching an object using keywords.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|Object API name.|64.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String,[ `ConnectApi.​RecordFieldValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-field-valu.md)>|Field values by field API|63.0|
|`id`|String|ID of the record.|63.0|
|`matchInfo`|[`ConnectApi.​MatchInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-match-inf.md)|Search information related to the search result.|63.0|
|`sourceUrl`|String|Source URL from where the record originated.|64.0|

**See Also**  


-   [ConnectApi.SearchResultGroup](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-result-grou.md)
-   [ConnectApi.ScopedSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-scoped-search-result.md)
-   [ConnectApi.SearchObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-objec.md)

