---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c24d2ed45690fdfabd7200bd7e8103d9cf7ddfad8cf33bc319f62c99544e971
title: Conversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eec00bd6964b27e9e0656a653daea37d6720f6e1b8b2a7c5371caa9136cc072
products:
  - Salesforce Platform
---

# Conversation

Represents a conversation between an end user and an agent. Available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Conversation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveModalities`|Active Modalities|string| |255| | |
|`ConversationChannelId`|Conversation Channel ID|reference| |18| | |
|`ConversationIdentifier`|Conversation Identifier|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndTime`|Conversation End time|datetime| | | | |
|`EndTimeMilliSecs`|Milliseconds portion of Conversation End time|int|9| | | |
|`Id`|Conversation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |128| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Conversation Name|string| |80| | |
|`StartTime`|Conversation Start time|datetime| | | | |
|`StartTimeMilliSecs`|Milliseconds portion of Conversation Start time|int|9| | | |

