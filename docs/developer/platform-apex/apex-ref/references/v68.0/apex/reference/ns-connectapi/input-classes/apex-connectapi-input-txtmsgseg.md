---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e0e348e5cb9c04548324dbe0f33bef6712071b0e854ec110469645875514a69
title: ConnectApi.TextSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-txtmsgseg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-txtmsgseg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8f5304d4d6ab0cd454f7da83bd3efc59b3edfac22f51c120cc71258f49b1d7f
products:
  - Salesforce Platform
---

# ConnectApi.TextSegmentInput

Include a text segment in a feed item or comment.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`text`|String|Plain text for this segment. If hashtags or links are detected in _text_, they’re included in the comment as hashtag and link segments. Mentions aren’t detected in _text_ and aren’t separated out of the text. Mentions require [`ConnectApi.MentionSegmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-mentionmsgseg.md).|28.0|

**See Also**  


-   [Edit a Comment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-comment.html)
-   [Edit a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-feed-element.html)
-   [Edit a Question Title and Post](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-question-title-post.html)
-   [Post a Rich-Text Feed Element with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-richtext-inlineimage.html)
-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

