---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12bd8f9b6213d2a38fcba9aab9c718598d0b83bceb1b13390f1ef35d2c5f1f9e
title: ConversationParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c83eb7ad4e195599a02333e636359980ca0f13030207fc371bedb4773792d65
products:
  - Salesforce Platform
---

# ConversationParticipant

Represents an active participant in a conversation. A new ConversationParticipant record is created each time a participant joins a conversation. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConversationParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationparticipant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppType`|App Type|string| |255| | |
|`ConversationId`|Conversation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Conversation Participant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JoinedTime`|Joined Time|datetime| | | | |
|`JoinedTimeMilliSecs`|Milliseconds portion of Joined Time|int|9| | | |
|`LastActiveTime`|Last Active Time|datetime| | | | |
|`LastActiveTimeMilliSecs`|Milliseconds portion of Last Active Time|int|9| | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LeftTime`|Left Time|datetime| | | | |
|`LeftTimeMilliSecs`|Milliseconds portion of Left Time|int|9| | | |
|`Name`|Conversation Participant Name|string| |80| | |
|`ParticipantContext`|Participant Context|string| |255| | |
|`ParticipantDisplayName`|Participant Display Name|string| |255| | |
|`ParticipantEntityId`|ParticipantEntity ID|reference| |18| | |
|`ParticipantKey`|Participant Key|string| |120| | |
|`ParticipantRole`|Participant Role|string| |36| | |
|`SupportedModalities`|Supported Modalities|string| |255| | |

