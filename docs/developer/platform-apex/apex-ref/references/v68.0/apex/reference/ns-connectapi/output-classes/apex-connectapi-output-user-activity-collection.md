---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1470024ab268c35fcfaf88b093d634511cd56c025f2aee809b3865d368e56cb6
title: ConnectApi.UserActivityCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-activity-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-activity-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30286c5782db54b4c6f1e6b7385216d63dc4fba0a4218066455fa0ecfed83dd9
products:
  - Salesforce Platform
---

# ConnectApi.UserActivityCollection

User activity collection.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activityType`|String|Type of user activity. Values are:<ul><li>`Bookmark`—User bookmarked a post.</li><li>`ChatterActivity`—Total counts of posts and comments made and likes and comments received for a user.</li><li>`ChatterLike`—User liked a post or comment.</li><li>`Comment`—User commented on a post.</li><li>`CompanyVerify`—User verified comment.</li><li>`DownVote`—User downvoted a post or comment.</li><li>`FeedEntityRead`—User read a post.</li><li>`FeedRead`—User read a feed.</li><li>`Mute`—User muted a post.</li><li>`Post`—User made a post.</li><li>`TopicEndorsement`—User endorsed another user on a topic or received endorsement on a topic.</li><li>`UpVote`—User upvoted a post or comment.</li></ul>|42.0|
|`userActivities`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​UserActivity​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-user-activity-summary.md#connectapiuseractivitysummary)>|Collection of user activities.|42.0|

**See Also**  


-   [ConnectApi.UserActivitiesJob](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-activities-job.md)

