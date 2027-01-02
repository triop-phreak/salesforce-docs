---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44d2b0d03f9cb68ef105fe7b86c96087d6f8a110753aec18238f12f4c8323c8
title: ConnectApi.EditCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-edit-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-edit-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee6c52b8baf8d59b1d3834264bfdbd3a64a02cead8fe716673e1adc7a1b6a3c8
products:
  - Salesforce Platform
---

# ConnectApi.EditCapability

If a feed element or comment has this capability, users who have permission can edit it.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isEditRestricted`|Boolean|Specifies whether editing this feed element or comment is restricted. If `true`, the context user can’t edit this feed element or comment. If `false`, the context user may or may not have permission to edit this feed element or comment. To determine if the context user can edit a feed element or comment, use the [`isFeedElementEditableByMe(communityId, feedElementId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-chatterfeeds-static-methods.md#isfeedelementeditablebymecommunityid-feedelementid) or [`isCommentEditableByMe(communityId, commentId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-chatterfeeds-static-methods.md#iscommenteditablebymecommunityid-commentid) method.|34.0|
|`isEditable​ByMeUrl`|String|The URL to check if the context user is able to edit this feed element or comment.|34.0|
|`lastEditedBy`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md#connectapiactor)|Who last edited this feed element or comment.|34.0|
|`lastEditedDate`|Datetime|The most recent edit date of this feed element or comment.|34.0|
|`latestRevision`|Integer|The most recent revision of this feed element or comment.|34.0|
|`relativeLast​EditedDate`|String|Relative last edited date, for example, “2h ago.”|34.0|

**See Also**  


-   [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment-capabilities.md)
-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

