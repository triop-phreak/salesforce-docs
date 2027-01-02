---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad3516e7f283c7ba7877ccdd2bb077205416a84a11108e40915f29e94ef4f727
title: ConnectApi.TopicsCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-topics-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topics-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f39315a140f0bf616d5e2ca6a89ba9cd4b78d5d4ed9f22f5cc71022314ee7eeb
products:
  - Salesforce Platform
---

# ConnectApi.TopicsCapability

If a feed element has this capability, the context user can add topics to it. Topics help users organize and discover conversations.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canAssignTopics`|Boolean|`true` if a topic can be assigned to the feed element, `false` otherwise.|32.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.md#connectapitopic)>|A collection of topics associated with this feed element.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

