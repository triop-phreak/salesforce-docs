---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fea76bb192d42e172c498bc16c4dcc07ff7ff14bfc82f97368e9f6df450c621
title: ConnectApi.Comment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-comment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d7dc30c0b226c7619b41029a17738f26770c5f292f18b05b7d0346433a7e458
products:
  - Salesforce Platform
---

# ConnectApi.Comment

A comment.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`attachment`|[`ConnectApi.​FeedItem​Attachment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md)|If the comment contains an attachment, property value is `ContentAttachment`. If the comment does not contain an attachment, it is `null`. **Important:** As of version 32.0, use the `capabilities` property.|28.0–31.0|
|`body`|[`ConnectApi.​FeedBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-body.md)|Body of the comment.|28.0|
|`capabilities`|[`ConnectApi.​CommentCapabilities`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment-capabilities.md#connectapicommentcapabilities)|Capabilities associated with the comment, such as any file attachments.|32.0|
|`clientInfo`|[`ConnectApi.​ClientInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-client-info.md)|Information about the connected app used to authenticate the connection.|28.0|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|28.0|
|`feedElement`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Feed element on which the comment is posted.| |
|`feedItem`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Feed item on which the comment is posted. **Important:** As of version 32.0, use the `feedElement` property.|28.0–31.0|
|`id`|String|Comment’s 18–character ID.|28.0|
|`isDelete​Restricted`|Boolean|If this property is `true`, the context user can’t delete the comment. If this property is `false`, the context user might be able to delete the comment.|28.0|
|`likes`|[`ConnectApi.​Chatter​Like​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-like-page.md)|The first page of likes for the comment.<br/>This property has no information for comments on direct messages.|28.0|
|`likesMessage`|[`ConnectApi.​Message​Body`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-body.md)|A message body that describes who likes the comment.<br/>This property is `null` for comments on direct messages.|28.0|
|`moderation​Flags`|[`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderationflags.md)|Information about the moderation flags on a comment. If `ConnectApi.Features.communityModeration` is `false`, this property is `null`.|29.0|
|`myLike`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|If the context user liked the comment, this property is a reference to the specific like, `null` otherwise. <br/>This property is `null` for comments on direct messages.|28.0|
|`parent`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Information about the parent feed-item for this comment.|28.0|
|`relativeCreatedDate`|String|The created date formatted as a relative, localized string, for example, “17m ago” or “Yesterday.”|28.0|
|`threadLevel`|Integer|Level of nesting for a comment. 0 indicates a standard comment with a parent post. 1 indicates a threaded comment with a parent comment and a parent post. 2 indicates a threaded comment with two parent comments and a parent post. The UI is limited to these three levels.|44.0|
|`threadParentId`|String|ID of the parent comment for a threaded comment.|44.0|
|`type`|[`ConnectApi.​CommentType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommenttype)|Type of comment.<ul><li>`ContentComment`—Comment holds a content capability.</li><li>`TextComment`—Comment contains only text.</li></ul>|28.0|
|`url`|String|Connect REST API URL to this comment.|28.0|
|`user`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Information about the comment author.|28.0|

**See Also**  


-   [ConnectApi.CommentPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment-page.md)
-   [ConnectApi.QuestionAndAnswersCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-question-and-answers-capability.md)

