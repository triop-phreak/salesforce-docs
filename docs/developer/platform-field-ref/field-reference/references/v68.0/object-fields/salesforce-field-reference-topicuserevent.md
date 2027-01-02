---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ad7efad39e2c507088905da233e31184109be2219c1b1106b066570aee87738
title: TopicUserEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-topicuserevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-topicuserevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea687e8fc07127438bafade6b2da679d7c0d347cc9c647446ce9237613b49605
products:
  - Salesforce Platform
---

# TopicUserEvent

Represents an action (such as comment, post, like, or share) made by a user on a topic. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TopicUserEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_topicuserevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionEnum`|Action|picklist| |40| | |
|`CreatedDate`|Create Date|datetime| | | | |
|`Id`|Event ID|id| |18| | |
|`NetworkId`|Network ID|reference| |18| | |
|`TopicId`|Topic ID|reference| |18| | |
|`UserId`|User ID|reference| |18| | |

