---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1da1956887c8842df91b195f4468e2b716f429a72c630edd12e51d5836da6fe
title: ConnectApi.SearchObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-search-objec.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-objec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62fdc813ef3b25fae73b0899d69c389e6d69c126b54126de6b44b24c104cc38d
products:
  - Salesforce Platform
---

# ConnectApi.SearchObject

Record results for the keyword search.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`displayFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Fields to display from the response.|63.0|
|`objectApiName`|String|Object API name.|63.0|
|`orderBy`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchApplied​OrderBy`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-applied-order-b.md)>|Applied order for object search.|63.0|
|`pageInfo`|[`ConnectApi.​PageInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-page-inf.md)|Page position information for the object search.|63.0-64.0|
|`searchResults`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​SearchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-resul.md)>|Search results from the query.|63.0|
|`spellCorrectionInfo`|[`ConnectApi.​SpellCorrection​Info`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-spell-correction-inf.md)|Spell correction information for the object search.|63.0|
|`status`|[`ConnectApi.​SearchStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-statu.md)|Provides status on the object search such as error messages and warnings.|63.0|

**See Also**  


-   [ConnectApi.SearchResultGroups](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-result.md)
-   [ConnectApi.SearchAnswer](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-answe.md)
-   [ConnectApi.ScopedSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-scoped-search-result.md)

