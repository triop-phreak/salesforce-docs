---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d06f8b9d55877ca6645ec52f1a930bf58effca4627a14e3953825f202b70d330
title: ConnectApi.RecommendationAudiencePage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_recommendation_audience_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recommendation_audience_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9c2b764d38db7568ad9bf4c00ec7ca76d9d7f22abb54be4721c67cd36cadbf2
description: A list of custom recommendation audiences.
---
# ConnectApi.RecommendationAudiencePage

A list of custom recommendation audiences.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| audienceCount | Integer | The total number of custom recommendation audiences. | 35.0 |
| currentPageUrl | String | URL to the current page. | 35.0 |
| nextPageUrl | String | URL to the next page. | 35.0 |
| previousPageUrl | String | URL to the previous page. | 35.0 |
| recommendation​Audiences | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​Recommendation​Audience](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recommendation_audience.htm#apex_connectapi_output_recommendation_audience "A custom recommendation audience.")\> | A list of custom recommendation audiences. | 35.0 |