---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4e5de338792e334e25b5b0fc11e0e8968518542e9213c916bc8338810655101
title: ConnectApi.FeedItemTopicPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-item-topic-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-topic-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fed68a21f31e3ee14a7a155c34d8c0afed7a2774c2dd82f183e63e245e15407a
products:
  - Salesforce Platform
---

# ConnectApi.FeedItemTopicPage

Feed item topic page.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.TopicsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topics-capability.md) is used.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`canAssignTopics`|Boolean|`true` if a topic can be assigned to the feed item, `false` otherwise.|28.0–31.0|
|`topics`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.md#connectapitopic)>|List of topics.|28.0–31.0|

