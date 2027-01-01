---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0f09cf6c031730f7b5db3883ca556252a793b2f0a7f91873235538c139662dda
title: ConnectApi.SearchResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_search_resul.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_resul.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd88969cdf20245a007a2b11a4064ba2fb86e6be97ec36875f141074e253f5f3
description: Results from searching an object using keywords.
---
# ConnectApi.SearchResult

Results from searching an object using keywords.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | Object API name. | 64.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​RecordFieldValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_field_valu.htm "Field value.")\> | Field values by field API | 63.0 |
| id | String | ID of the record. | 63.0 |
| matchInfo | [ConnectApi.​MatchInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_match_inf.htm "Search information related to the search result.") | Search information related to the search result. | 63.0 |
| sourceUrl | String | Source URL from where the record originated. | 64.0 |

#### See Also

- [ConnectApi.SearchResultGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_result_grou.htm "Search result group.")
- [ConnectApi.ScopedSearchResults](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_scoped_search_result.htm "Keyword search results for an object.")
- [ConnectApi.SearchObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_objec.htm "Record results for the keyword search.")