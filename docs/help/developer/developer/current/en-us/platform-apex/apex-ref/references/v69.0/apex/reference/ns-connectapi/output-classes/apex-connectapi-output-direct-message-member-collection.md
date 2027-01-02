---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0442adc94947486a1839a8462f9bf20f5e9e0e715cccac6614541c62a34f1fdd
title: ConnectApi.DirectMessageMemberPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-direct-message-member-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-member-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c9b6b89f51462251d544704ad7c8f6eed2ab134cd84365b301f8f11800faa82
products:
  - Salesforce Platform
---

# ConnectApi.DirectMessageMemberPage

A collection of direct message members.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Page token to access the current page of direct message members.|39.0|
|`currentPageUrl`|String|URL to the current page of direct message members.|39.0|
|`nextPageToken`|String|Page token to access the next page of direct message members.|39.0|
|`nextPageUrl`|String|URL to the next page of direct message members.|39.0|
|`users`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)>|Collection of direct message members.|39.0|

**See Also**  


-   [ConnectApi.DirectMessageCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-direct-message-capability.md)
-   [ConnectApi.DirectMessageMemberActivity](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-direct-message-membership-activity.md)

