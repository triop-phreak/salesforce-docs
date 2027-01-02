---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d379de76e354e6223586c8da27cedd030d82f28f298f442339b74e008c7525a7
title: ConnectApi.SearchAppliedOrderBy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-applied-order-b.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-applied-order-b.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 678cc2e3832e3b535e9999b0ca91cae98bb5456bb1c0c2d405051a89a36ada5d
products:
  - Salesforce Platform
---

# ConnectApi.SearchAppliedOrderBy

The applied order for object search.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`field`|String|Field used to sort the results.|63.0|
|`order`|[`ConnectApi.​OrderDirection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisearchorder)|Order direction. Values are:<ul><li>`Ascending`</li><li>`Descending`</li></ul>|63.0|
|`orderNulls`|[`ConnectApi.SearchNullsOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisearchnullsorder)|Null value order. Values are:<ul><li>`Firsts`—Null values are sorted first.</li><li>`Lasts`—Null values are sorted last.</li></ul>|63.0|

**See Also**  


-   [ConnectApi.ObjectQueryInfo](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-object-query-inf.md)
-   [ConnectApi.SearchObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-objec.md)

