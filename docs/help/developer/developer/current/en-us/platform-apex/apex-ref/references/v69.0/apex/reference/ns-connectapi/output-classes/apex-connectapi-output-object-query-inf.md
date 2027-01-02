---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b83e13d5c428ae75020ff05165a22d1ecd3103aae4446cd07405b0ce32fb26f
title: ConnectApi.ObjectQueryInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-object-query-inf.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-query-inf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07612238cafabd335066b2361dd3df87d640ed72ee4ce2d158a9a69301fb5c24
products:
  - Salesforce Platform
---

# ConnectApi.ObjectQueryInfo

Search query metadata related to the object.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`displayFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Fields to display from the response.|64.0|
|`hasMoreResults`|Boolean|Specifies whether there are more records to fetch matching the search query for the object (`true`) or not (`false`).|64.0|
|`nameField`|String|Name field identifier of the object.|64.0|
|`numberOfMatches`|Integer|Number of results for the object matching the search query.|64.0|
|`orderBy`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchApplied​OrderBy`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-applied-order-b.md)>|Applied order for object search.|64.0|
|`source`|String|Source name for the object.|64.0|
|`spellCorrectionInfo`|[`ConnectApi.​SpellCorrection​Info`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-spell-correction-inf.md)|Spell correction information for the object search.|64.0|
|`status`|[`ConnectApi.​SearchStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-statu.md)|Status on the object search such as error messages and warnings.|64.0|

**See Also**  


-   [ConnectApi.QueryInfo](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-query-inf.md)
-   [ConnectApi.ScopedSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-scoped-search-result.md)

