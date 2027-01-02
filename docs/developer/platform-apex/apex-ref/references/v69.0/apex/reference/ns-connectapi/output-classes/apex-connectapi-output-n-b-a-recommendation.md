---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d5a22236eff66aaead05ec9bf0b4213a28330f73b950219bc1356332f5f719a
title: ConnectApi.NBARecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2681b0b1977181e9ff540a2ea6d22e133d3f9f85aff1bb5f24501ee84f6f2c10
products:
  - Salesforce Platform
---

# ConnectApi.NBARecommendation

A recommendation returned by a recommendation strategy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`aiModel`|String|Reserved for future use.|47.0|
|`acceptanceLabel`|String|Text indicating user acceptance of the recommendation.|45.0|
|`description`|String|Description of the recommendation.|45.0|
|`externalId`|String|External ID of the recommendation. This ID doesn’t need to be a Salesforce 18-character ID. For example, it can be a product number from an external system.|46.0|
|`imageUrl`|String|URL to the asset file to display.|45.0|
|`recommendation​Mode`|String|Reserved for future use.Mode of recommendation, if you’re using Einstein Intelligent Offers, an AppExchange package.|46.0|
|`recommendation​Score`|Double|Reserved for future use.|46.0|
|`rejectionLabel`|String|Text indicating user rejection of the recommendation.|45.0|
|`target`|[`ConnectApi.​AbstractNBATarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-n-b-a-target.md)|Target to act on.|45.0|
|`targetAction`|[`ConnectApi.​AbstractNBAAction`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-n-b-a-action.md)|Action to recommend.|45.0|

**See Also**  


-   [ConnectApi.NBARecommendations](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-recommendations.md)

