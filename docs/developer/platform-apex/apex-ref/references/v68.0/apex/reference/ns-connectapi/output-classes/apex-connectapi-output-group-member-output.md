---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9309a7d08d258d9b3b286879471be2f4f1e3800e1e09450f5076cdb838cfc6a3
title: ConnectApi.GroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-group-member-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-group-member-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18654de9cf3ccfa8d4c68c38f6236a1cbe5292a31157dedb6f712a81132f6f51
products:
  - Salesforce Platform
---

# ConnectApi.GroupMember

Member of a group.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|String|User’s 18-character ID.|28.0|
|`lastFeed​AccessDate`|Datetime|The date and time at which the group member last accessed the group feed.|31.0|
|`role`|`ConnectApi.​GroupMembership​Type` Enum|Type of membership the user has with the group.<ul><li>`GroupOwner`</li><li>`GroupManager`</li><li>`NotAMember`</li><li>`NotAMemberPrivateRequested`</li><li>`StandardMember`</li></ul>|28.0|
|`url`|String|Connect REST API URL to this membership.|28.0|
|`user`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Information about the user who is subscribed to this group.|28.0|

**See Also**  


-   [ConnectApi.GroupMemberPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-groupmemberpage.md)

