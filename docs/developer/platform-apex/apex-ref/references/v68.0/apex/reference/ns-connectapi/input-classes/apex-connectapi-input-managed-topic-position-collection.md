---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b09a6732966730e81763987d52e92ce845acd2f4b9999456c587e93fa05f481a
title: ConnectApi.ManagedTopicPositionCollectionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-topic-position-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-topic-position-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8785d0ed8f759f6f61881ecea460d6e05034b0b741356b01eec620f9ccc6f2a3
products:
  - Salesforce Platform
---

# ConnectApi.ManagedTopicPositionCollectionInput

A collection of relative positions of managed topics.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`managedTopic​Positions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedTopic​PositionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-topic-position.md)>|List of relative positions of managed topics. This list can include `Featured` and `Navigational` managed topics and doesn’t need to include all managed topics.<br/>For more information about reordering managed topics, see the example in [reorderManagedTopics(communityId, managedTopicPositionCollection)](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-managedtopics-static-methods.md#reordermanagedtopicscommunityid-managedtopicpositioncollection).|Required|32.0|

