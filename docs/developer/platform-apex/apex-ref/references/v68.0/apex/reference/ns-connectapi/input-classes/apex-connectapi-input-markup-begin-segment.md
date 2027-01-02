---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89eb858b243d4d3bb2cc22434cb2397b57f7e9dd4c361e1ae68b0b2fdbed1b22
title: ConnectApi.MarkupBeginSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-markup-begin-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-markup-begin-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5f44cf4dc20b1b967573cbf2a343ed2c18adfa6fbea172361d08a65c363c42
products:
  - Salesforce Platform
---

# ConnectApi.MarkupBeginSegmentInput

The beginning tag for rich text markup.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`altText`|String|Alternative text for the `Hyperlink` segment.|Optional|45.0|
|`markupType`|[`ConnectApi.​MarkupType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimarkuptype)|Type of rich text markup.<ul><li>`Bold`—Bold tag.</li><li>`Code`—Code tag.</li><li>`Hyperlink`—Hyperlink anchor tag.</li><li>`Italic`—Italic tag.</li><li>`ListItem`—List item tag.</li><li>`OrderedList`—Ordered list tag.</li><li>`Paragraph`—Paragraph tag.</li><li>`Strikethrough`—Strikethrough tag.</li><li>`Underline`—Underline tag.</li><li>`UnorderedList`—Unordered list tag.</li></ul>Markup segments with a `markupType` of `Code` can include only text segments.|Required|35.0|
|`url`|String|URL for the `Hyperlink` segment. Supported hyperlink URLs start with `http://` or `https://`.|Required for `Hyperlink`|45.0|

**See Also**  


-   [Post a Rich-Text Feed Element with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-richtext-inlineimage.html)
-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

