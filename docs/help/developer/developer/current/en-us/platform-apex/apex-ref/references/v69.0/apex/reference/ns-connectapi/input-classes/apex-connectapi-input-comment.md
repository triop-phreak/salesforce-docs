---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c17008bc8bdc3ace9a935e52d0d11b6d7cf81adba2691e1c2d14779fbf3d94ec
title: ConnectApi.CommentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-comment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-comment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4604d6dc1e6e0212e271960d469d5fcb3bb3f3e70c2991df24713480fbbbb14e
products:
  - Salesforce Platform
---

# ConnectApi.CommentInput

Comment input used to add rich comments, for example, comments that include mentions or file attachments.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attachment`|[`ConnectApi.​FeedItem​AttachmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditematt.md)|Specifies an attachment for the comment. Valid values are: <ul><li>`ContentAttachmentInput`</li><li>`NewFileAttachmentInput`</li></ul>`LinkAttachmentInput` is not permitted for comments. **Important:** As of version 32.0, use the `capabilities` property.|Optional|28.0–31.0|
|`body`|[`ConnectApi.​MessageBody​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-msgbody.md)|Description of message body. The body can contain up to 10,000 characters and 25 mentions. Because the character limit can change, clients should make a `describeSObjects()` call on the FeedItem or FeedComment object and look at the length of the `Body` or `CommentBody` field to determine the maximum number of allowed characters.<br/>To edit this property in a comment, use [`updateComment(communityId, commentId, comment)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-chatterfeeds-static-methods.md#updatecommentcommunityid-commentid-comment). Editing comments is supported in version 34.0 and later.<br/>Rich text and inline images are supported in comment bodies in version 35.0 and later. Inline images in content bodies must use content document (069) image files previously uploaded to Salesforce. Entity links are supported in version 43.0 and later.|Required|28.0|
|`capabilities`|[`ConnectApi.​CommentCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-comment-capability-set.md)|Specifies any capabilities for the comment, such as a file attachment.|Optional|32.0|
|`threadParentId`|String|ID of the parent comment for a threaded comment.|Optional|44.0|

**See Also**  


-   [Post a Comment with a Mention](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-feed-element-2.html)
-   [Post a Comment with a New File](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-feed-element-3.html)
-   [Post a Comment with an Existing File](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-feed-element-4.html)
-   [Post a Rich-Text Comment with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-richtext-inlineimage.html)
-   [Post a Rich-Text Feed Comment with a Code Block](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-richtext-code-snippet.html)
-   [Edit a Comment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-comment.html)
-   [postCommentToFeedElement(communityId, feedElementId, comment, feedElementFileUpload)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#postcommenttofeedelementcommunityid-feedelementid-comment-feedelementfileupload)

