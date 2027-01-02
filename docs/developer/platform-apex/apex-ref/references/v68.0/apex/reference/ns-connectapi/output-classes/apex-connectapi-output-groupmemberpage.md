---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcd39c8dc46dc78f69623b7adbb0974032371c4e5d90944c4ca64aa4ec514841
title: ConnectApi.GroupMemberPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-groupmemberpage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupmemberpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85c641d8569d2a2c1171cdc114f806c0c65bb825c7aa285f1ada8639b461a97c
products:
  - Salesforce Platform
---

# ConnectApi.GroupMemberPage

Page of group members.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`members`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.GroupMember`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-group-member-output.md#connectapigroupmember)>|List of group members.|28.0|
|`myMembership`|[`ConnectApi.Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|If the context user is a member of this group, returns information about that membership, otherwise, `null`.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`totalMemberCount`|Integer|Total number of group members across all pages.|28.0|

