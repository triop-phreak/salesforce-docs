---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef092fdcbbe16c723e1f597ea2507080fc3e1ffffe9c9d03498e3776b9f94c29
title: ConnectApi.DirectMessageMemberActivityPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-direct-message-membership-activity-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-membership-activity-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19bdb1c62798b93908bbfaaffa4a0b2e84005e89104c2cb226922c41d7e8c44c
products:
  - Salesforce Platform
---

# ConnectApi.DirectMessageMemberActivityPage

A page of direct message member activities.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activities`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​DirectMessage​MemberActivity`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-membership-activity.md#connectapidirectmessagememberactivity)>|Collection of direct message member activities.|40.0|
|`currentPageToken`|String|Token identifying the current page.|40.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|40.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|40.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|40.0|

**See Also**  


-   [ConnectApi.DirectMessageCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-direct-message-capability.md)

