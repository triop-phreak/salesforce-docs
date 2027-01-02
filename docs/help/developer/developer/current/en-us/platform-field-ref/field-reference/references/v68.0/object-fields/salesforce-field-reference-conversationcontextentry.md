---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42fa853239be98dee9661b4a6eea11960d7f5da8099ff864327e379ddfb667bc
title: ConversationContextEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationcontextentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationcontextentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed1cf593a03129f8f5163a1b19a3fceeb77b3d55c93c67a9772475491162f9f
products:
  - Salesforce Platform
---

# ConversationContextEntry

Represents the context of a message or an event in the chat history between an agent and a messaging user. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConversationContextEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationcontextentry.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConversationContextEntryName`|Conversation Context Entry Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomDetailContextKey`|Key|textarea| |131072| | |
|`CustomDetailContextValue`|Value|textarea| |131072| | |
|`Id`|Conversation Context Entry ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Chat Transcript ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

