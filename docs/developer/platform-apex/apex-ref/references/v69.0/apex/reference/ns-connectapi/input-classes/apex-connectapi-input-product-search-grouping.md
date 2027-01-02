---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15bebdb975340c596601f9560e87faf05bd82c671afea4ade98974e9e632792c
title: ConnectApi.ProductSearchGroupingInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-product-search-grouping.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-product-search-grouping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55ae7b2f195017750de755149a9740e29f200858b768302905058f8f5724ed9e
products:
  - Salesforce Platform
---

# ConnectApi.ProductSearchGroupingInput

Grouping information for product search results.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`groupingOption`|[`ConnectApi.​CommerceSearch​GroupingOption`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchgroupingoption)|Grouping option for search results. Values are:<ul><li>`BestMatch`—Search results are grouped by the best-match product of the variation group.</li><li>`NoGrouping`—Search results aren’t grouped.</li><li>`VariationParent`—Search results are grouped by the variation parent.</li></ul>|Required|52.0|
|`topProductType`|[`ConnectApi.​CommerceSearch​TopProductType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchtopproducttype)|Type of the top product to return for each product group in search results. Value is:<ul><li>`VariationParent`</li></ul><br/>If `NoGrouping` is specified for `groupingOption`, `topProductType` is ignored.|Optional|52.0—62.0|

