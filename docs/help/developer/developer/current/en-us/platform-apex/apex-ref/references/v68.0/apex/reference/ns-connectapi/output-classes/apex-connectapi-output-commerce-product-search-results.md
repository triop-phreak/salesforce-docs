---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7404b9cd8efb6783dd6d0a4ab196ee039707e70c3b9921062e93039070e11bb
title: ConnectApi.CommerceProductSearchResults
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-product-search-results.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-product-search-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 556ce6bdaca6d4c471e3130c655aafa885e4db821b0710bcc69fe0c37dd456d5
products:
  - Salesforce Platform
---

# ConnectApi.CommerceProductSearchResults

Product search results information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`categories`|[`ConnectApi.​SearchCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-category.md)|Categories from the search results.|52.0|
|`correlationId`|String|Reserved for future use.|55.0|
|`facets`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchFacet`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-facet.md)>|Facets from the search results.|52.0|
|`locale`|String|Locale of the search results.|52.0|
|`productsPage`|[`ConnectApi.​ProductSummaryPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-product-summary-collection.md)|Page of products from the search results.|52.0|

