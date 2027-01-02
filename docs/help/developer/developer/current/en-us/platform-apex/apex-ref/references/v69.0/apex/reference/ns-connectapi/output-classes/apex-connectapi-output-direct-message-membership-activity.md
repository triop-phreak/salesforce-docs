---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c49220ecd431b37b665c8ab466ebd8035e7d7c77d41070aeb80552bbfe5ee79
title: ConnectApi.DirectMessageMemberActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-direct-message-membership-activity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-membership-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61246e222ce59775de62812ce222763135bd2ee60a0914718cc9eb982f1fbcbf
products:
  - Salesforce Platform
---

# ConnectApi.DirectMessageMemberActivity

Direct message member activity.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activityDate`|Datetime|Direct message member activity date.|40.0|
|`actor`|[`ConnectApi.​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)|User who changed the direct message membership.|40.0|
|`membersAdded`|[`ConnectApi.​DirectMessage​MemberPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-member-collection.md#connectapidirectmessagememberpage)|Members added to the direct message as part of the activity.|40.0|
|`membersRemoved`|[`ConnectApi.​DirectMessage​MemberPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-member-collection.md#connectapidirectmessagememberpage)|Members removed from the direct message as part of the activity.|40.0|

**See Also**  


-   [ConnectApi.DirectMessageMemberActivityPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-direct-message-membership-activity-collection.md)

