---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bec8ab2fda4252197c9b305ee9a1e56965437f0438295909dbb138b0659b58aa
title: ConnectApi.ProductSearchResults
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-search-results.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-search-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 892c3b3c054e47acc0a3029c1f176b903bac3c988a427abcba33dd5b64e1a693
products:
  - Salesforce Platform
---

# ConnectApi.ProductSearchResults

Product search results.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`categories`|[`ConnectApi.​SearchCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-category.md)|Categories from the search results.|52.0|
|`correlationId`|String|Reserved for future use.|55.0|
|`facets`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchFacet`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-facet.md)>|Facets from the search results.|52.0|
|`locale`|String|Locale of the search results.|52.0|
|`productsPage`|[`ConnectApi.​ProductSummaryPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-summary-collection.md)|Page of products from the search results.|52.0|

