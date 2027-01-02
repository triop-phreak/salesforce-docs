---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 412d87d15016097ab561fc37947f1b8f4f5c01de31086936148a25fb902b8564
title: ConnectApi.ObjectMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-object-metadat.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-metadat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 870bcc9243cf7ec52b6e4d2f2b3eb0de24e79e5e691e36928911b6f1957c4caf
products:
  - Salesforce Platform
---

# ConnectApi.ObjectMetadata

Search metadata related to the object.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dataCategories`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​DataCategoryMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-category-metadat.md)>|Metadata on each data category for the object.|63.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​FieldMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-field-metadat.md)>|Metadata on each field of the object.|63.0|
|`label`|String|Name of the object.|63.0|
|`labelPlural`|String|Plural name of the object.|63.0|
|`objectApiName`|String|API name of the object|63.0|
|`themeInfo`|[`ConnectApi.​ThemeInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-theme-inf.md)|Theme related to the object.|63.0|

**See Also**  


-   [ConnectApi.SearchResultGroups](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-result.md)
-   [ConnectApi.SearchAnswer](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-search-answe.md)
-   [ConnectApi.ScopedSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-scoped-search-result.md)

