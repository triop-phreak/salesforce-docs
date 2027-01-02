---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdba09f611b6084a7520f411eec33cc963449d03222f2326003e8ce27135083f
title: ConnectApi.EntityRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-entity-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-entity-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 069f8aabaa400fca4a5f7ffe324ff5263232926e85531363fef530fe6dd24a8e
products:
  - Salesforce Platform
---

# ConnectApi.EntityRecommendation

A Chatter, custom, or static recommendation.

Subclass of [ConnectApi.AbstractRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-recommendation.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actOnUrl`|String|For user, file, group, topic, and record `entity` types, use this Connect REST URL with a POST request to take action on the recommendation.<br/>For `ConnectApi.RecommendedObject` `entity` types, such as custom recommendations, use the `actionUrl` property of the [ConnectApi.PlatformAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-platform-action.md) to take action on the recommendation.|32.0|
|`action`|[`ConnectApi.​Recommendation​ActionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationactiontype)|Specifies the action to take on a recommendation.<ul><li>`follow`—Follow a file, record, topic, or user.</li><li>`join`—Join a group.</li><li>`view`—View a file, group, article, record, user, custom, or static recommendation.</li></ul>|32.0|
|`entity`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md)|The entity with which the receiver is recommended to take action.|32.0|

