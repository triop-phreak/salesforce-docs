---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8abca55e0623d13b317ecbd3a75e659ad26ae61bb6cb67468c02c6b4f0e160e4
title: LiveChatTranscriptEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechattranscriptevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechattranscriptevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33b11138cfa9254b08a3b30f18ac12129a5d3a7b74c381466f6eab9f5cc9bff1
products:
  - Salesforce Platform
---

# LiveChatTranscriptEvent

Captures specific events that occur over the lifetime of a chat. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatTranscriptEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechattranscriptevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AgentId`|User ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Detail`|Detail|string| |255| | |
|`Id`|Chat Transcript Event ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LiveChatTranscriptId`|Chat Transcript ID|reference| |18| | |
|`Name`|Chat Transcript Event Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Time`|Time|datetime| | | | |
|`Type`|Type|picklist| |255| | |

