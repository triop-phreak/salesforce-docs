---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35076e99b0f28811117299c42deb05c2fdf96f7eae5b21533b3d2f3213b5023b
title: ConnectApi.ScheduledRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-scheduled-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-scheduled-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44f14bb98f69b74b544d2ec0c3d792fa021552ec105e8fd62d09c907a725ac67
products:
  - Salesforce Platform
---

# ConnectApi.ScheduledRecommendation

Represents a scheduled custom recommendation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channel`|[`ConnectApi.​Recommendation​Channel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)|A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:<ul><li>`CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.</li><li>`CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.</li><li>`CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.</li><li>`CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.</li><li>`CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.</li><li>`DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.</li></ul>|36.0|
|`enabled`|Boolean|Indicates whether scheduling is enabled. If `true`, the custom recommendation is enabled and appears in Experience Cloud sites. If `false`, custom recommendations in feeds in Salesforce mobile web aren’t removed, but no new custom recommendations appear. In Customer Service and Partner Central sites, disabled custom recommendations no longer appear.|35.0|
|`id`|String|18-character ID of the scheduled custom recommendation.|35.0|
|`rank`|Integer|The rank determining the order of this scheduled custom recommendation.|35.0|
|`recommendation​AudienceId`|String|ID of the audience for the scheduled custom recommendation.|35.0|
|`recommendation​Definition​Representation`|[`ConnectApi.​Recommendation​Definition`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommendation-definition.md#connectapirecommendationdefinition)|Custom recommendation definition that this scheduled recommendation schedules.|35.0|
|`url`|String|URL to the Connect REST API resource for the scheduled custom recommendation.|35.0|

**See Also**  


-   [ConnectApi.ScheduledRecommendationPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-scheduled-recommendation-collection.md)

