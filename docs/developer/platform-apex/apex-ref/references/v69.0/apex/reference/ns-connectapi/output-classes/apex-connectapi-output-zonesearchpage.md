---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40e44629d1a49c1d7ba7323323acba33b801132511b25f919cc65b5132139f6
title: ConnectApi.ZoneSearchPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-zonesearchpage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-zonesearchpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fed8b7a6fa4ce93968edb3796133b09936ace4ebf16f4999f2de5cf282098a37
products:
  - Salesforce Platform
---

# ConnectApi.ZoneSearchPage

Page of zone search results.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|29.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ZoneSearchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-zonesearchresult.md#connectapizonesearchresult)>|List of search results.|29.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|

