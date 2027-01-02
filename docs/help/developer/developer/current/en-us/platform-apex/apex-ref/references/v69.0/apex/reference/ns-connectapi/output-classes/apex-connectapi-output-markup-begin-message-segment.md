---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e74bce0b19836ba7f7008e79dbdb2f35943ce1982f62ef73d88f902a4f1d4f5
title: ConnectApi.MarkupBeginSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-markup-begin-message-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-markup-begin-message-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9c8da0f4c6610f8a2226d30428f043aaa8fad84817719ea26cc704a35008f6c
products:
  - Salesforce Platform
---

# ConnectApi.MarkupBeginSegment

The beginning of rich text markup.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`altText`|String|Alternative text for the segment, if available.|45.0|
|`htmlTag`|String|The HTML tag for this markup.|35.0|
|`markupType`|[`ConnectApi.​MarkupType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimarkuptype)|Type of rich text markup.<ul><li>`Bold`—Bold tag.</li><li>`Code`—Code tag.</li><li>`Hyperlink`—Hyperlink anchor tag.</li><li>`Italic`—Italic tag.</li><li>`ListItem`—List item tag.</li><li>`OrderedList`—Ordered list tag.</li><li>`Paragraph`—Paragraph tag.</li><li>`Strikethrough`—Strikethrough tag.</li><li>`Underline`—Underline tag.</li><li>`UnorderedList`—Unordered list tag.</li></ul>|35.0|
|`url`|String|URL to the segment, if available.|45.0|

