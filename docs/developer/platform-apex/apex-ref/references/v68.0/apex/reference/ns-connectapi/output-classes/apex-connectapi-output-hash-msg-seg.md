---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e8a3f00178632403b1bb58f69945168cbf293c2f46b80c6f0dcb92035e5b279
title: ConnectApi.HashtagSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-hash-msg-seg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-hash-msg-seg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a66be30ba86334f05da8bf482115211b5a9814d81f55594d55bfb299b7c54063
products:
  - Salesforce Platform
---

# ConnectApi.HashtagSegment

Hashtag segment.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`tag`|String|Text of the topic without the hash symbol (#).|28.0|
|`topicUrl`|String|Connect REST API Topics resource that searches for the topic:`/services/data/v67.0/chatter​/topics?exactMatch=true&q=topic`|28.0|
|`url`|String|Connect REST API Feed Items resource URL that searches for the topic in all feed items in an organization:`/services/data/v67.0/chatter​/feed-items?q=topic`|28.0|

