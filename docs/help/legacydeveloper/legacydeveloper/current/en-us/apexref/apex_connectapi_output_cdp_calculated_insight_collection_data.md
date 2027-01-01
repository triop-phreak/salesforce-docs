---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f45cd915ace0555e2fbd03307694413bdd2ad189f5aec8c471dbef0d965490b0
title: ConnectApi.CdpCalculatedInsightPageData
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_calculated_insight_collection_data.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight_collection_data.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d2b8f76c6aab3b612d02ab05fd2e2fe7c09f47e414038571fafecec10281e70
description: Calculated insight collection data.
---
# ConnectApi.CdpCalculatedInsightPageData

Calculated insight collection data.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| count | Integer | Number of results returned in the page. | 57.0 |
| currentPageToken | String | Token identifying the current page. | 57.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 57.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpCalculated​InsightOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight.htm "Calculated insight.")\> | List of calculated insights. | 57.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 57.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 57.0 |
| previousPageToken | String | Token identifying the previous page, or null if there isn’t a previous page. | 57.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 57.0 |
| total | Integer | Total row count of calculated insights. | 57.0 |

#### See Also

- [ConnectApi.CdpCalculatedInsightPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight_collection.htm "Collection of calculated insights.")