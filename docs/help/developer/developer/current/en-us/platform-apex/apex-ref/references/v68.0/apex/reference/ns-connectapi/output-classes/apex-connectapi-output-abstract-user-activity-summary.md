---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35f16cf2076b923c5b579cba4ecb9f2c28c7650cf291be3242ed4653dd03ea1e
title: ConnectApi.UserActivitySummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-user-activity-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-user-activity-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18f3bfad3d83694e93e75eb190e9574b4303a6942c25b1aa996051dbcf6ed891
products:
  - Salesforce Platform
---

# ConnectApi.UserActivitySummary

User activity summary.

This class is abstract.

Superclass of:

-   [ConnectApi.CommentSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment-summary.md)
-   [ConnectApi.FeedPostSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-post-summary.md)
-   [ConnectApi.FeedReadSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-read-summary.md)
-   [ConnectApi.TopicEndorsementSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic-endorsement-summary.md)
-   [ConnectApi.UserFeedEntityActivitySummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-feed-entity-activity-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activityDate`|Datetime|Date of the user activity.|42.0|
|`activityType`|String|Type of user activity. Values are:<ul><li>`Bookmark`—User bookmarked a post.</li><li>`ChatterActivity`—Total counts of posts and comments made and likes and comments received for a user.</li><li>`ChatterLike`—User liked a post or comment.</li><li>`Comment`—User commented on a post.</li><li>`CompanyVerify`—User verified comment.</li><li>`DownVote`—User downvoted a post or comment.</li><li>`FeedEntityRead`—User read a post.</li><li>`FeedRead`—User read a feed.</li><li>`Mute`—User muted a post.</li><li>`Post`—User made a post.</li><li>`TopicEndorsement`—User endorsed another user on a topic or received endorsement on a topic.</li><li>`UpVote`—User upvoted a post or comment.</li></ul>|42.0|
|`activityUrl`|String|URL to the user activity.|42.0|
|`community`|[`ConnectApi.​CommunitySummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-community-summary.md#connectapicommunitysummary)|Experience Cloud site in which the user performed the activity.|42.0|

**See Also**  


-   [ConnectApi.UserActivityCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-activity-collection.md)

