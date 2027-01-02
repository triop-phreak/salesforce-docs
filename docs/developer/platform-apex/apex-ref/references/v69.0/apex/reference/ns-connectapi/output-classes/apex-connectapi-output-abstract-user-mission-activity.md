---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c6898642eeb00e194d04ca9d9f1c230bba4a64b6c3352e33bc80ad62b6aea73
title: ConnectApi.AbstractUserMissionActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-user-mission-activity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-user-mission-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b24eabcbcf565a50e6540ab157c0d75c54480185e79aa6be13d437ac014ebe05
products:
  - Salesforce Platform
---

# ConnectApi.AbstractUserMissionActivity

User activity associated with missions.

This class is abstract.

Superclass of:

-   [ConnectApi.UserMission](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-mission.md)
-   [ConnectApi.UserMissionActivity](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-mission-activity.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activityCount`|Integer|Number of mission activities of the specified type for the user.|45.0|
|`activityType`|String|Type of mission activity for a user. Values are:<ul><li>`FeedItemAnswerAQuestion`—User answered a question.</li><li>`FeedItemLikeSomething`—User liked a post or comment.</li><li>`FeedItemMarkAnswerAsBest`—User marked an answer as the best answer.</li><li>`FeedItemPostQuestion`—User posted a question.</li><li>`FeedItemReceiveAComment`—User received a comment on a post.</li><li>`FeedItemReceiveALike`—User received a like on a post or comment.</li><li>`FeedItemReceiveAnAnswer`—User received an answer to a question.</li><li>`FeedItemWriteAComment`—User commented on a post.</li><li>`FeedItemWriteAPost`—User made a post.</li><li>`FeedItemYourAnswerMarkedBest`—​User’s answer was marked as the best answer.</li></ul>|45.0|

**See Also**  


-   [ConnectApi.UserMissionActivityCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-mission-activity-collection.md)

