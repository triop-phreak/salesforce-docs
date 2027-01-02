---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96bdf7ebaab8705dfbe324366aaf485c7ce9294fdc37a90f1e1e4a3168de7688
title: ConnectApi.RecommendationReaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-reaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-reaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc6eb598d467a40bef94d46850bb3f96a7294d33b6a7f87e45241825336a71cf
products:
  - Salesforce Platform
---

# ConnectApi.RecommendationReaction

A reaction to a recommendation produced by a recommendation strategy

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`aiModel`|String|Reserved for future use.|47.0|
|`contextRecord`|[`ConnectApi.Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Reference to the context record.|45.0|
|`createdBy`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Reference to the reaction creator.|45.0|
|`createdDate`|Datetime|Reaction creation date.|45.0|
|`externalId`|String|External target ID of the recommendation reacted on. This ID doesn’t need to be a Salesforce 18-character ID. For example, it can be a product number from an external system.|46.0|
|`id`|String|Reaction record ID.|45.0|
|`onBehalfOf`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Reference to the user or record that is indirectly reacting to the recommendation.|45.0|
|`reactionType`|[`ConnectApi.​RecommendationReaction​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationreactiontype)|Type of reaction to a recommendation. Values are:<ul><li>`Accepted`</li><li>`Rejected`</li></ul>|45.0|
|`recommendation​Mode`|String|Reserved for future use.Mode of recommendation, if you’re using Einstein Intelligent Offers, an AppExchange package.|46.0|
|`recommendation​Score`|Double|Reserved for future use.Einstein score, if you’re using Einstein Intelligent Offers, an AppExchange package.|46.0|
|`strategy`|[`ConnectApi.​RecordSnapshot`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-snapshot.md#connectapirecordsnapshot)|Strategy that recommended the target record.|45.0|
|`targetAction`|[`ConnectApi.​RecordSnapshot`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-snapshot.md#connectapirecordsnapshot)|Target action that is recommended.|45.0|
|`targetRecord`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Reference to the target record.|45.0|
|`url`|String|URL to the recommendation reaction.|45.0|

**See Also**  


-   [ConnectApi.RecommendationReactions](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-reaction-collection.md)

