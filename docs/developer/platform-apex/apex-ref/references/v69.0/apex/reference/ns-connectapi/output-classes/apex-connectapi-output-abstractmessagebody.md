---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb32af7f6c8d05d173318688edf89698d2d55bff3b2c26cd527f7f009232f8cf
title: ConnectApi.AbstractMessageBody
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstractmessagebody.md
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

