---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a47f3fec9383084a9be8392a14486fdbd57def8f1a75bdf488028c4bd0790b4f
title: ConnectApi.MarkupEndSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-markup-end-message-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-markup-end-message-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f3f33f08ced9a164c4a16db1a0c4b141d9b42effeee7fca890c23275430f039
products:
  - Salesforce Platform
---

# ConnectApi.MarkupEndSegment

The end of rich text markup.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`htmlTag`|String|The HTML tag for this markup.|35.0|
|`markupType`|[`ConnectApi.​MarkupType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimarkuptype)|Type of rich text markup.<ul><li>`Bold`—Bold tag.</li><li>`Code`—Code tag.</li><li>`Hyperlink`—Hyperlink anchor tag.</li><li>`Italic`—Italic tag.</li><li>`ListItem`—List item tag.</li><li>`OrderedList`—Ordered list tag.</li><li>`Paragraph`—Paragraph tag.</li><li>`Strikethrough`—Strikethrough tag.</li><li>`Underline`—Underline tag.</li><li>`UnorderedList`—Unordered list tag.</li></ul>|35.0|

