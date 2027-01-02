---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68423f828243fc686bb9f42d4ac0dbe1072be4384b55dd8ced57f39be2e482a0
title: ConnectApi.SearchCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-search-category.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 106cbe7dd8e140c13b8cd74eb42bb99a3b07f37f06788ac6eacaa17a55184b61
products:
  - Salesforce Platform
---

# ConnectApi.SearchCategory

Search category.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`category`|[`ConnectApi.​ProductCategoryData`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-category.md)|Information about the category.|52.0|
|`children`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-category.md)>|First-level child categories of the category searched with non-empty search results.|52.0|
|`productCount`|Long|Number of products in the search results that belong to the category.|52.0|

**See Also**  


-   [ConnectApi.ProductSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-search-results.md)

