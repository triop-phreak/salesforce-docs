---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d29c67f80b641f1118e353bac014538391357ef40eb076355e53324fae942cdc
title: ConversationEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f4d1029df870e632e3a3672e951ff6cf7e23e54810ba05b00886de3eb862b97
products:
  - Salesforce Platform
---

# ConversationEntry

Represents a message or event in a voice call or messaging session. The schema on this page only applies to conversation entries for legacy chat. Refer to the ConversationEntry (Off-Core) schema in the Messaging Object Model guide to see the ConversationEntry schema for Enhanced Channels. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConversationEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationentry.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActorId`|Actor ID|reference| |18| | |
|`ActorName`|Actor Name|string| |650| | |
|`ActorType`|Actor Type|picklist| |40| | |
|`ClientDuration`|ClientDuration|int|9| | | |
|`ClientTimestamp`|ClientTimestamp|datetime| | | | |
|`ConversationEntityId`|Conversation ID|reference| |18| | |
|`ConversationId`|Conversation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EntryEndTime`|Entry End Time|datetime| | | | |
|`EntryTime`|Entry Start Time|datetime| | | | |
|`EntryTimeMilliSecs`|Entry Time Milli Seconds(last 3 digits)|int|9| | | |
|`EntryType`|Entry Type|picklist| |40| | |
|`HasAttachments`|Has Attachments|boolean| | | | |
|`Id`|Conversation Entry ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Message`|Message|textarea| |131072| | |
|`MessageDeliverTime`|Message Deliver Time|datetime| | | | |
|`MessageIdentifier`|Message ID|string| |36| | |
|`MessageReadTime`|Message Read Time|datetime| | | | |
|`MessageSendTime`|Message Send Time|datetime| | | | |
|`MessageStatus`|Message Status|picklist| |40| | |
|`MessageStatusCode`|Message Status Code|string| |25| | |
|`Seq`|Sequence|int|9| | | |
|`ServerReceivedTimestamp`|ServerReceivedTimestamp|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

