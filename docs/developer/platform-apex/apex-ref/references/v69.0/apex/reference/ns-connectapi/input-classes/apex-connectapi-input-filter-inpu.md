---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74772976fe3b2ce28ca968d1777bed02d97b3df88e8083fc92af598e496b91f1
title: ConnectApi.SearchFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-filter-inpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-filter-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b2c2de4ff675f30b207152c81e4e12ea8f3db51d7aa8e08d8440b180b824242
products:
  - Salesforce Platform
---

# ConnectApi.SearchFilter

Filter input for object search.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`field`|String|Field to use in the filter.|Optional|63.0|
|`operator`|[`ConnectApi.​FilterOperator`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilteroperator)|Filter operator. Values are:<ul><li>`EqOp`—Equal</li><li>`ExcludesOp`—Excludes</li><li>`GtOp`—Greater than</li><li>`GteOp`—Greater than or equal</li><li>`InOp`—In</li><li>`IncludesOp`—Includes</li><li>`LikeOp`—Like</li><li>`LtOp`—Less than</li><li>`LteOp`—Less than or equal</li><li>`NeOp`—Not equal</li><li>`NinOp`—Not in</li></ul>|Optional|63.0|
|`values`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-abstract-list-inpu.md)>|Values of the filter, it can be a List of String, Boolean, Long, or Double. Do not mix data types for filter values, for example, `["A", "B", "C"]` is valid, but `["A", -7, false]` isn't.|Optional|63.0|

**See Also**  


-   [ConnectApi.SearchRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-search-reques.md)

