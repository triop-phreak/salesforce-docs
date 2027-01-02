---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 856317fa8c5255c4349dc1f17fdefce65c1a14ceb80c2fd69f13d9abdaa31e08
title: ConnectApi.InlineImageSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-inline-image-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-inline-image-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b3c4e5d49149195a32392679f29c579bc4e7bdb5275191d32cdd5056b1e28c4
products:
  - Salesforce Platform
---

# ConnectApi.InlineImageSegmentInput

An inline image segment.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`altText`|String|Alt text for the inline image.|Optional<br/>If not specified, the title of the inline image file is used as the alt text.|35.0|
|`fileId`|String|ID of the inline image file.|Required|35.0|

**See Also**  


-   [Post a Rich-Text Feed Element with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-richtext-inlineimage.html)
-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

