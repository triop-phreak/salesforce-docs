---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d5edb59d65a84f05baf357a64ed1c5f324a507e10d2baf5f26de6451c4bcea6
title: ConnectApi.TopicInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-topic.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-topic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d2b523586dcea5ea84bfcf06b3fc06feb41e8fc87901f61c463098b6a8f5fe1
products:
  - Salesforce Platform
---

# ConnectApi.TopicInput

Update a topic’s name or description or merge topics.

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`description`|String|Description of the topic|29.0|
|`idsToMerge`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of up to five secondary topic IDs to merge with the primary topic<br/>If any of the secondary topics are navigational or featured topics, they lose their topic type, topic images, and children topics. Their feed items are reassigned to the primary topic. If you merge a topic with a content topic, the content associations are preserved. If you merge a topic with an inactive endorsee, the endorsement isn’t mapped to the primary topic.|33.0|
|`name`|String|Name of the topic<br/>Use this property to change only the capitalization and spacing of the topic name.|29.0|

**See Also**  


-   [updateTopic(communityId, topicId, topic)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#updatetopiccommunityid-topicid-topic)

