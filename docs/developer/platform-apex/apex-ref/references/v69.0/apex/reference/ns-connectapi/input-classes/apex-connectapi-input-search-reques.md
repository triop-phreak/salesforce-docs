---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea3e35f3b81335703fa74d6188adbe006ff83af8ca6b6b0dc38921615c987f23
title: ConnectApi.SearchRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-search-reques.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-search-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72edfe2e14086351eba1720fe5ac2ea9027d290a45f66382000e1236fd0b66dc
products:
  - Salesforce Platform
---

# ConnectApi.SearchRequest

Search request input for searching an object.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`q`|String|Query term to search on. Query term must be two or more characters.|Required|63.0|
|`configurationName`|String|Name of the search configuration to apply. Look up search configuration names from Search Manager.|Optional|63.0|
|`dataCategories`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchData​Category`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-data-category-inpu.md)>|List of data categories to filter.|Optional|63.0|
|`displayFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of fields to display and return in the search results. By default, the fields displayed are defined by the search layout.|Optional|63.0|
|`filters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-filter-inpu.md)>|List of filters to apply.|Optional|63.0|
|`highlights`|Boolean|Specifies whether search generates a text highlight (`true`) or not (`false`). The default value is `false`.|Optional|63.0|
|`offset`|Integer|Search page offset position. Default value is `0`, which indicates displaying results from the beginning without skipping any entries.|Optional|63.0|
|`orderBy`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchOrderBy`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-by-inpu.md)>|Order by input for object search.|Optional|63.0|
|`pageSize`|Integer|Number of results in a page. Valid values are from 1 through 1999. If unspecified the default value is `20`.|Optional|63.0|
|`spellcheck`|Boolean|Specifies whether search should apply spellcheck (`true`) or not (`false`). The default value is `true`.|Optional|63.0|

**See Also**  


-   [find(objectApiName, request)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-search-static-methods.md#findobjectapiname-request)

