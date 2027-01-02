---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81aa5bd242e71be1a575892bf299f31a414d3c780184364c23f9df99eb06e7a1
title: ConnectApi.NBARecommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-recommendations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-recommendations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca09e37bb5a989194f638c945a70054ea396027dff33155c200d261d4c568502
products:
  - Salesforce Platform
---

# ConnectApi.NBARecommendations

Recommendations returned by a recommendation strategy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`debug`|String|Runtime debug information recorded during recommendation strategy execution.|45.0|
|`errors`|String|Runtime errors that occurred during recommendation strategy execution.|45.0|
|`executionId`|String|ID of the recommendation strategy execution.|45.0|
|`onBehalfOfId`|String|ID of the user or entity for which the recommendation strategy was executed.|45.0|
|`recommendations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​NBARecommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-recommendation.md)>|List of recommendations returned by a recommendation strategy.|45.0|
|`trace`|[`ConnectApi.​StrategyTrace`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-strategy-trace.md)|Trace information for the recommendation strategy execution, if requested.|45.0|

