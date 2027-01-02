---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c70d4d9975ae738de069a339f13388829c02251805071ffc99e75fc78ef9f8c8
title: ConnectApi.UserMissionActivityCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-mission-activity-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-mission-activity-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a209c0bd3219ba27ed492499bf849738b1ff89ba22913eb1068390c9bec1b682
products:
  - Salesforce Platform
---

# ConnectApi.UserMissionActivityCollection

List of mission activities for a user.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`community`|[`ConnectApi.​CommunitySummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-community-summary.md)|Experience Cloud site in which the user performed activities.|45.0|
|`userId`|String|ID of the user.|45.0|
|`userMission​Activities`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractUser​MissionActivity`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-user-mission-activity.md)>|List of mission activities performed by the user.|45.0|
|`userName`|String|Name of the user.|45.0|

**See Also**  


-   [ConnectApi.UserMissionActivitiesJob](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-mission-activities-job.md)

