---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69e29b0f7c1031add4f59fe05130feb83ac8ad01e7f3f2ee9345310eedbb6b85
title: ConnectApi.SearchOrderBy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-order-by-inpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-by-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c19eae08750a738bad45a0c0c28dccd881cad76fb8c8cf52c220cf17d0617401
products:
  - Salesforce Platform
---

# ConnectApi.SearchOrderBy

Order by parameter for object search.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`field`|String|Field to sort the results by.|Optional|63.0|
|`order`|[`ConnectApi.​SearchOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisearchorder)|Order direction. Values are:<ul><li>`Ascending`</li><li>`Descending`</li></ul>Default value is `Ascending`.|Optional|63.0|
|`orderNulls`|[`ConnectApi.SearchNullsOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisearchnullsorder)|Null value order. Values are:<ul><li>`Firsts`—Null values are sorted first.</li><li>`Lasts`—Null values are sorted last.</li></ul>Default value is `Firsts`.|Optional|63.0|

**See Also**  


-   [ConnectApi.SearchRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-search-reques.md)

