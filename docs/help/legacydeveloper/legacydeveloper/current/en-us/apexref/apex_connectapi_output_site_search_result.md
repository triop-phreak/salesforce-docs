---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1658072d05fa29904ae4d4390c83841d6e96d2b08422d9ceae47d91462c81e33
title: ConnectApi.SiteSearchResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_site_search_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_site_search_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ae096f508a668711647dd6faf8d33a1f65ca088e8fd846506a6ff62ccc6f793
description: Site search result.
---
# ConnectApi.SiteSearchResult

Site search result.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token for the current page of search results. | 54.0 |
| currentPageUrl | String | URL to the current page of search results. | 54.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​SiteSearchItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_site_search_item.htm "Site search result item.")\> | Collection of search result items. | 54.0 |
| language | String | Language of the search results. | 54.0 |
| nextPageToken | String | Token for the next page of search results. | 54.0 |
| nextPageUrl | String | URL to the next page of search results, or null if there isn’t a next page. | 54.0 |
| pageSize | Integer | Number of items per page in search results. | 54.0 |
| previousPageToken | String | Token for the previous page of search results. | 54.0 |
| previousPageUrl | String | URL to the previous page of search results, or null if there isn’t a previous page. | 54.0 |
| totalItems | Integer | Total number of items in the search results across all pages. | 54.0 |