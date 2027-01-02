---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e89fe12e6355c76c102f8e2718e604a291fe543076a37efa878e69dbab67e6
title: ConnectApi.Topic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-topic.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17311c6f6e819138f470ce5f71d2db0e4464bcf73fcb5337f3cc9e89bf3b6158
products:
  - Salesforce Platform
---

# ConnectApi.Topic

Topic.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|29.0|
|`description`|String|Description of the topic.|29.0|
|`id`|String|18-character ID.|29.0|
|`images`|[`ConnectApi.​TopicImages`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic-images.md)|Images associated with the topic.|32.0|
|`isBeingDeleted`|Boolean|`true` if the topic is currently being deleted; `false` otherwise.<br/>After the topic is deleted, when attempting to retrieve the topic, the output is NOT_FOUND.|33.0|
|`name`|String|Name of the topic.|29.0|
|`nonLocalized​Name`|String|Non-localized name of the topic.|36.0|
|`talkingAbout`|Integer|Number of people talking about this topic over the last two months, based on factors such as topic additions and comments on posts with the topic.|29.0|
|`url`|String|URL to the topic detail page.|29.0|

**See Also**  


-   [ConnectApi.ManagedTopic](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-topic.md)
-   [ConnectApi.TopicPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-topicpage.md)
-   [ConnectApi.TopicEndorsement](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-topicendorsement.md)
-   [assignTopic(communityId, recordId, topicId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#assigntopiccommunityid-recordid-topicid)
-   [assignTopicByName(communityId, recordId, topicName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#assigntopicbynamecommunityid-recordid-topicname)
-   [getTopic(communityId, topicId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettopiccommunityid-topicid)
-   [updateTopic(communityId, topicId, topic)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#updatetopiccommunityid-topicid-topic)
-   [createTopic(communityId, name, description)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#createtopiccommunityid-name-description)
-   [mergeTopics(communityId, topicId, idsToMerge)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#mergetopicscommunityid-topicid-idstomerge)
-   [ConnectApi.TopicEndorsementCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-topicendorsementcollection.md)
-   [ConnectApi.TopicSuggestion](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-topicsuggestion.md)
-   [ConnectApi.TopicsCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-topics-capability.md)

