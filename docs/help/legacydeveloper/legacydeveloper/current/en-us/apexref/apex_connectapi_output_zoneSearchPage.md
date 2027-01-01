---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: af32a33cdd435ebe71de38748df6a266a3a94159fa316f623193a2ec6d542294
title: ConnectApi.ZoneSearchPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_zoneSearchPage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zoneSearchPage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd5b575453686a04248f9fbce1820dbb5e0b5edd7367692dcd1b61965a7488fd
description: Page of zone search results.
---
# ConnectApi.ZoneSearchPage

Page of zone search results.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token identifying the current page. | 29.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 29.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ZoneSearchResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zoneSearchResult.htm#apex_connectapi_output_zoneSearchResult "Information about a specific zone search result.")\> | List of search results. | 29.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 29.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 29.0 |