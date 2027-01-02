---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e2b1d141d2d258be830a9c1df81f055d345bbeaaca91347b6060cecb66c542
title: ConnectApi.SiteSearchResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-site-search-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-site-search-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f40dd4aa391e3dd77306f3fbeeaeeace904716b546ce8342c82df06d62bf86bf
products:
  - Salesforce Platform
---

# ConnectApi.SiteSearchResult

Site search result.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Token for the current page of search results.|54.0|
|`currentPageUrl`|String|URL to the current page of search results.|54.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SiteSearchItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-site-search-item.md)>|Collection of search result items.|54.0|
|`language`|String|Language of the search results.|54.0|
|`nextPageToken`|String|Token for the next page of search results.|54.0|
|`nextPageUrl`|String|URL to the next page of search results, or `null` if there isn’t a next page.|54.0|
|`pageSize`|Integer|Number of items per page in search results.|54.0|
|`previousPageToken`|String|Token for the previous page of search results.|54.0|
|`previousPageUrl`|String|URL to the previous page of search results, or `null` if there isn’t a previous page.|54.0|
|`totalItems`|Integer|Total number of items in the search results across all pages.|54.0|

