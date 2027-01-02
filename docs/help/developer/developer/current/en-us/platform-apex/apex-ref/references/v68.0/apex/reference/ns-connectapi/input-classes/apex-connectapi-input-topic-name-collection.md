---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01725b2df49c12cb330f0ddbae59f3ad98a5c514b35c6a332ca111c61ba141c7
title: ConnectApi.TopicNamesInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-topic-name-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-topic-name-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d71e8514d75825229178e262f483f1e32cc29afda5100e6db28bf2cfb3fabdff
products:
  - Salesforce Platform
---

# ConnectApi.TopicNamesInput

A list of topic names to replace currently assigned topics. Also a list of suggested topics to assign.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`topicNames`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A list of up to 10 topic names for a feed item or 100 topic names for a record.|Required|35.0|
|`topicSuggestions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A list of suggested topics to assign to a record or feed item to improve future topic suggestions.|Optional|37.0|

**See Also**  


-   [reassignTopicsByName(communityId, recordId, topicNames)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#reassigntopicsbynamecommunityid-recordid-topicnames)
-   [ConnectApi.ArticleTopicAssignmentJobInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-article-topic-assignment-job.md)

