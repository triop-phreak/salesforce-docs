---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0773e597684e98ebd79d04ffabaea5f7dda0acafe43c100d70101b15023fe6b8
title: ConnectApi.ProductSearchInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-product-search.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-product-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f62dd194a213f33621e4e1a3891b513c18e32796a0d4f663bcce5bec93466490
products:
  - Salesforce Platform
---

# ConnectApi.ProductSearchInput

Product search.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`categoryId`|String|Category ID returns results for products in this category or its subcategories. If you omit `categoryId` from the request, all categories are searched. If you specify `categoryId` and `searchTerm`, only products in the specified category are searched.|Required if `searchTerm` isn’t specified|52.0|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Product fields to return in search results. Search results include fields you have access to. If unspecified, returns the `Name`, `Description`, `StockKeepingUnit`, `ProductCode`, and `Family` fields.|Optional|52.0|
|`grouping`|[`ConnectApi.​ProductSearch​GroupingInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-product-search-grouping.md)|Specifies whether to group products in search results and how to group them.If unspecified, the default is the value specified in **Search** \| **Results Display Settings** \| **Results Grouping**.|Optional|52.0|
|`includePrices`|Boolean|Specifies whether to include prices for products in search results (`true`) or not (`false`). If unspecified, defaults to `false`.|Optional|52.0|
|`includeQuantity​Rule`|Boolean|Specifies whether to include purchase quantity rule information for products in search results (`true`) or not (`false`). If unspecified, defaults to `false`.|Optional|52.0|
|`page`|Integer|Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.|Optional|52.0|
|`pageSize`|Integer|Specifies the number of items per page. Valid values are from 1 through 200. If unspecified, the default is the value specified in Results per Page in **Search** \| **Results Display Settings**.|Optional|52.0|
|`refinements`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​RefinementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refinement.md)>|List up to nine refinements (facets) for search results. Buyers or shoppers can select up to 20 values for each refinement.|Optional|52.0|
|`searchTerm`|String|List of up to 32 space-separated search terms.|Required if `categoryId` isn’t specified|52.0|
|`sortRuleId`|String|ID of the sort rule that specifies the order of products in the search results.|Optional|52.0|

