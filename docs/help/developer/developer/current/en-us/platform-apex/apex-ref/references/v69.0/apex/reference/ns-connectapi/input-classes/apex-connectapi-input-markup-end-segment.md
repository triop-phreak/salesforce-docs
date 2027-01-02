---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e855b69b3c4a75cdf6c267816eb5565f87e537733b166f78aff99a218b92c519
title: ConnectApi.MarkupEndSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-markup-end-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-markup-end-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f367da4739f3d2b7a9eff1007bdc25c4c996ea9334bc1d87986cd5d746f79d23
products:
  - Salesforce Platform
---

# ConnectApi.MarkupEndSegmentInput

The end tag for rich text markup.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`markupType`|[`ConnectApi.​MarkupType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimarkuptype)|Type of rich text markup.<ul><li>`Bold`—Bold tag.</li><li>`Code`—Code tag.</li><li>`Hyperlink`—Hyperlink anchor tag.</li><li>`Italic`—Italic tag.</li><li>`ListItem`—List item tag.</li><li>`OrderedList`—Ordered list tag.</li><li>`Paragraph`—Paragraph tag.</li><li>`Strikethrough`—Strikethrough tag.</li><li>`Underline`—Underline tag.</li><li>`UnorderedList`—Unordered list tag.</li></ul>|Required|35.0|

**See Also**  


-   [Post a Rich-Text Feed Element with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-richtext-inlineimage.html)
-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

