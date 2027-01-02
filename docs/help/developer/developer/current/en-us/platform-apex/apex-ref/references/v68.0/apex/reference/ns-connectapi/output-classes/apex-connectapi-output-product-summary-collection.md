---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd42187a9d8968bad670fc0a38712e7e35e82be27c8fea913be83731c4e6c695
title: ConnectApi.ProductSummaryPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-summary-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-summary-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c6f5b2e0987abc14ad087a418e214c4fcf762caae74f12dee545bb524fb5b77
products:
  - Salesforce Platform
---

# ConnectApi.ProductSummaryPage

Page of product summaries.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the product.|52.0|
|`pageSize`|Integer|Number of products per page in the search results.|52.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-summary.md)>|Collection of product summaries.|52.0|
|`total`|Long|Total number of products in the search results.|52.0|

**See Also**  


-   [ConnectApi.ProductSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-search-results.md)

