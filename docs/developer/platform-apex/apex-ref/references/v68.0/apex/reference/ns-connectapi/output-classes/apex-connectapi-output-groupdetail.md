---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77689ee741889726d82e312db0181da8df5b5970de5ab81571badae53820353a
title: ConnectApi.ChatterGroupDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-groupdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f52a2846b043b1d617b33b96c5f9b18741a633873b160b63a040a0c3cd5efc6
products:
  - Salesforce Platform
---

# ConnectApi.ChatterGroupDetail

Chatter group details.

Subclass of [ConnectApi.ChatterGroup](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-group.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`fileCount`|Integer|The number of files posted to the group.|28.0|
|`information`|[`ConnectApi.​Group​Information`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupinformation.md)|Describes the Information section of the group. If the group is private, this section is visible only to members. If the context user is not a member of the group or does not have Modify All Data or View All Data permission, this value is `null`.|28.0|
|`pending​Requests`|Integer|The number of requests to join a group that are in a pending state.|29.0|

**See Also**  


-   [ConnectApi.ChatterGroupPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-grouppage.md)
-   [ConnectApi.UserGroupDetailPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-group-detail-collection.md)

