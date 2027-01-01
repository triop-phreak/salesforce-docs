---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e559eccf158955060282e17bb1c07f5d28d2501d33cac6863c1810b0273c091e
title: ConnectApi.ObjectMetadata
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_object_metadat.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_object_metadat.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bff8b74235e35e38a13a27a569f813782121ec8922d65e570ebd6033309135d
description: Search metadata related to the object.
---
# ConnectApi.ObjectMetadata

Search metadata related to the object.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| dataCategories | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​DataCategoryMetadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_category_metadat.htm "Data category metadata for the object.")\> | Metadata on each data category for the object. | 63.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​FieldMetadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_field_metadat.htm "Search metadata for the field of an object.")\> | Metadata on each field of the object. | 63.0 |
| label | String | Name of the object. | 63.0 |
| labelPlural | String | Plural name of the object. | 63.0 |
| objectApiName | String | API name of the object | 63.0 |
| themeInfo | [ConnectApi.​ThemeInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_theme_inf.htm "Theme information related to an object.") | Theme related to the object. | 63.0 |

#### See Also

- [ConnectApi.SearchResultGroups](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_result.htm "Results of searching objects using keywords.")
- [ConnectApi.SearchAnswer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_answe.htm "Results of searching objects using a natural language query.")
- [ConnectApi.ScopedSearchResults](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_scoped_search_result.htm "Keyword search results for an object.")