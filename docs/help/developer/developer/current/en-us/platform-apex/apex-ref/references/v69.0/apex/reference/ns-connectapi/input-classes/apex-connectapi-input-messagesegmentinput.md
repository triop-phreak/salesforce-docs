---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65620f312d4715ac2dd5e7d0de772a1315903c866bce01c4dc841b4b3619ff27
title: ConnectApi.MessageSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-messagesegmentinput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 590b43a1da432ef3530c2e80827c3325772a076715a5de4e4987c783e36931cb
products:
  - Salesforce Platform
---

# ConnectApi.MessageSegmentInput

Used to add rich message segments to feed items and comments.

This class is abstract and has no public constructor. You can make an instance only of a subclass.

Superclass for:

-   [ConnectApi.EntityLinkSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-entity-link-segment.md)
-   [ConnectApi.HashtagSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-hashtag.md)
-   [ConnectApi.InlineImageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-inline-image-segment.md)
-   [ConnectApi.LinkSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-linkmsgseg.md)
-   [ConnectApi.MarkupBeginSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-markup-begin-segment.md)
-   [ConnectApi.MarkupEndSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-markup-end-segment.md)
-   [ConnectApi.MentionSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-mentionmsgseg.md)
-   [ConnectApi.TextSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-txtmsgseg.md)

Use the [ConnectApiHelper repository on GitHub](https://github.com/forcedotcom/ConnectApiHelper) to simplify many of the tasks accomplished with ConnectApi.MessageSegmentInput, such as posting with inline images, rich text, and mentions.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`type`|[`ConnectApi.​MessageSegment​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimessagesegmenttype)|The type of message segment. Values are:<ul><li>`EntityLink`</li><li>`FieldChange`</li><li>`FieldChangeName`</li><li>`FieldChangeValue`</li><li>`Hashtag`</li><li>`InlineImage`</li><li>`Link`</li><li>`MarkupBegin`</li><li>`MarkupEnd`</li><li>`Mention`</li><li>`MoreChanges`</li><li>`ResourceLink`</li><li>`Text`</li></ul>|Required|23.0|

**See Also**  


-   [Edit a Comment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-comment.html)
-   [Edit a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-feed-element.html)
-   [Edit a Question Title and Post](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-question-title-post.html)
-   [Post a Rich-Text Feed Element with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-richtext-inlineimage.html)
-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

