---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a71cf9a799e256f5ce94b4307c193d375ccda15a6126eb961aaf66640b9651c
title: ConnectApi.AbstractMessageBody
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstractmessagebody.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractmessagebody.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 185ff2d1c1c3ce30a0cec44d724fa8f327abcc390c8cf63b1815caf101a09079
products:
  - Salesforce Platform
---

# ConnectApi.AbstractMessageBody

Abstract message body.

This class is abstract.

Superclass of:

-   [ConnectApi.FeedBody](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-body.md)
-   [ConnectApi.MessageBody](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-body.md)

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`isRichText`|Boolean|Indicates whether the body is rich text.|35.0|
|`messageSegments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​​Message​Segment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md)>|List of message segments|28.0|
|`text`|String|Display-ready text. Use this text if you don’t want to process the message segments.|28.0|

