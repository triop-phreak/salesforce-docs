---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d6b47c96a93e1d24fc281442c9e71750904490c72aafe4a92848766991d9b8b
title: ConversationInsightEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationinsightevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationinsightevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59e1d12d5b0db7e2ef2386be36c32bd5da67d02672d5ab1cca777fe00df09553
products:
  - Salesforce Platform
---

# ConversationInsightEvent

Notifies subscribers whenever an Einstein Insight rule is triggered. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ConversationInsightEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Detail`|Detail|string| |18| | |
|`EventUuid`|Event UUID|string| |36| | |
|`InsightChannelType`|Insight Channel Type|picklist| |255| | |
|`InsightKeywords`|Insight Keywords|json| |250000| | |
|`InsightOwner`|Insight Owner|string| |18| | |
|`InsightParticipants`|Insight Participants|json| |250000| | |
|`InsightTypeKey`|Insight Type Key|string| |36| | |
|`InsightTypeName`|Insight Type Name|string| |80| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`UnifiedActivity`|Unified Activity|string| |18| | |

