---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af587d38c63caaf1aa114197c4923eb62a522429112545dae5966961cc913105
title: ConnectApi.RecommendationAudiencePage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-recommendation-audience-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommendation-audience-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea862608ee607cf31abeaf8e496ba7858ad0da2bd5718bc9d0b35cc6921ce09c
products:
  - Salesforce Platform
---

# ConnectApi.RecommendationAudiencePage

A list of custom recommendation audiences.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`audienceCount`|Integer|The total number of custom recommendation audiences.|35.0|
|`currentPageUrl`|String|URL to the current page.|35.0|
|`nextPageUrl`|String|URL to the next page.|35.0|
|`previousPageUrl`|String|URL to the previous page.|35.0|
|`recommendation​Audiences`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Recommendation​Audience`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommendation-audience.md#connectapirecommendationaudience)>|A list of custom recommendation audiences.|35.0|

