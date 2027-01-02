---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90d489d50100ac0d308b66c5e5a8e5da5ae215a737ad58eb28b8e7167ed6cc01
title: ConnectApi.SearchDataCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-data-category-inpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-data-category-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 497c092a80bec5269786c398505f07f8489c0f6e71e05fd29f63c10eeef9bb98
products:
  - Salesforce Platform
---

# ConnectApi.SearchDataCategory

Data category input for object search.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`categories`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of data category names to filter.|Optional|63.0|
|`groupName`|String|Name of the data category group to filter.|Optional|63.0|
|`operator`|[`ConnectApi.SearchDataCategoryOperator`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisearchdatacategoryoperator)|Data category operator.<ul><li>`Above`—Queries the data category and all of its parent categories.</li><li>`AboveOrBelow`—Queries the data category, all of its parent categories, and all of its subcategories.</li><li>`At`—Queries the data category.</li><li>`Below`—Queries the data category and all of its subcategories.</li></ul>|Optional|63.0|

**See Also**  


-   [ConnectApi.SearchRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-search-reques.md)

