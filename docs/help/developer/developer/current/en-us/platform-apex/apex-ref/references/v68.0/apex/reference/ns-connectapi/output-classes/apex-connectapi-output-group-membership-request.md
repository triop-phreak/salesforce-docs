---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80e85e5318362aefde0a4f1671438a451a02d74c8f97382cfc1cc93519e4fa68
title: ConnectApi.GroupMembershipRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-group-membership-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-group-membership-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b6b069fe14697a5f44e9d92a4f6ff4bfae50828b85b3339066f29bdaa9b0b9
products:
  - Salesforce Platform
---

# ConnectApi.GroupMembershipRequest

Request to become a group member.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|28.0|
|`id`|String|ID for the group membership request object.|28.0|
|`lastUpdateDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|28.0|
|`requestedGroup`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Information about the group the context user is requesting to join.|28.0|
|`responseMessage`|String|A message for the user if their membership request is declined. The value of this property is used only when the value of the `status` property is `Declined`.<br/>The maximum length is 756 characters.|28.0|
|`status`|`ConnectApi.​GroupMembership​RequestStatus` Enum|Status of a request to join a private group. Values are:<ul><li>`Accepted`</li><li>`Declined`</li><li>`Pending`</li></ul>|28.0|
|`url`|String|URL of the group membership request object.|28.0|
|`user`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Information about the user requesting membership in a group.|28.0|

**See Also**  


-   [ConnectApi.GroupMembershipRequests](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-group-membership-requests.md)

