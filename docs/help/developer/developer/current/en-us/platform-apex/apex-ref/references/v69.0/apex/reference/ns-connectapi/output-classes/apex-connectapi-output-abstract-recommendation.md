---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22b4171270b7a409fed2baaa9968ccb9737e1d4a11eac5175581560e8576b8ed
title: ConnectApi.AbstractRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56672cf04c24166c0607b2f5ce52e92294c695f7b3b066ed52dbfcbd679cfc15
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRecommendation

A Chatter, custom, or static recommendation.

This class is abstract.

Superclass of:

-   [ConnectApi.EntityRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-entity-recommendation.md)
-   [ConnectApi.NonEntityRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-non-entity-recommendation.md)

    ConnectApi.NonEntityRecommendation isn’t used in version 34.0 and later. In version 34.0 and later, [ConnectApi.EntityRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-entity-recommendation.md) is used for all recommendations.


|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`explanation`|[`ConnectApi.​Recommendation​Explanation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rec-explanation-summary.md)|The Chatter, custom, or static recommendation explanation.|32.0|
|`platformAction​Group`|[`ConnectApi.​PlatformAction​Group`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-platform-action-group.md#connectapiplatformactiongroup)|A platform action group instance with state appropriate for the context user.|34.0|
|`recommendation​Type`|[`ConnectApi.​RecommendationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationtype)|Specifies the type of record being recommended.|32.0|
|`url`|String|URL for the Chatter, custom, or static recommendation.|34.0|

**See Also**  


-   [ConnectApi.RecommendationsCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recommendation-capability.md)
-   [ConnectApi.RecommendationCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recommendation-collection.md)

