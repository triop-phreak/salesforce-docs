---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d5a1c1d1777492411dc48245a7c5d0629f5940c627aa7def923e5c856ea16e
title: ConnectApi.RecommendationReactionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-n-b-a-reaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-n-b-a-reaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e89c42340e83159ee55ac744c2e40b614d21317d559af4a77b30d7fd4018727
products:
  - Salesforce Platform
---

# ConnectApi.RecommendationReactionInput

A reaction to a recommendation produced by a recommendation strategy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`aiModel`|String|Reserved for future use.|Optional|47.0|
|`contextRecordId`|String|ID of the context record. For example, if the next best action is on a case detail page, the ID of the case.|Optional|45.0|
|`executionId`|String|ID of the original recommendation strategy execution.|Optional|45.0|
|`externalId`|String|External ID of the recommendation. This ID doesn’t need to be a Salesforce 18-character ID. For example, it can be a product number from an external system.|Optional|46.0|
|`onBehalfOfId`|String|ID of the user or entity for which the reaction took place.|Optional|45.0|
|`reactionType`|[`ConnectApi.​Recommendation​ReactionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationreactiontype)|Type of reaction to a recommendation. Values are:<ul><li>`Accepted`</li><li>`Rejected`</li></ul>|Required|45.0|
|`recommendation​Mode`|String|Reserved for future use.Mode of recommendation, if you’re using Einstein Intelligent Offers, an AppExchange package.|Optional|46.0|
|`recommendation​Score`|Double|Reserved for future use.Einstein score, if you’re using Einstein Intelligent Offers, an AppExchange package.|Optional|46.0|
|`strategyName`|String|Name of the recommendation strategy.|Required|45.0|
|`targetActionId`|String|ID of the target action.|Optional|45.0|
|`targetActionName`|String|Name of the target action.|Required|45.0|
|`targetId`|String|ID of the recommendation that is being reacted to.|Required|45.0|

