---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba8abca700a29b30e7f3c9856b9b511d4399f46f4df61712629d34438908575
title: DataObjectDataChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataobjectdatachgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataobjectdatachgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea1f6815c6a8d4837835e3b028de6251883accf579cd8c9daaf6ab1741810a7b
products:
  - Salesforce Platform
---

# DataObjectDataChgEvent

Notifies subscribers of an action within Data Cloud. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DataObjectDataChgEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionDeveloperName`|Action identifier|string| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventCreationDateTime`|Event creation time|datetime| | | | |
|`EventPrompt`|Trigger (Insert/Update/Delete/Action) that caused this event|picklist| |255| | |
|`EventPublishDateTime`|Event published time|datetime| | | | |
|`EventSchemaVersion`|Schema version|string| |4000| | |
|`EventType`|Type of Data Cloud Event|string| |4000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`Offset`|Event offset for the events triggered per action configured per tenant|string| |4000| | |
|`PayloadCurrentValue`|Current data|textarea| |128000| | |
|`PayloadMetadata`|Metadata JSON with additional information about the payload|textarea| |128000| | |
|`PayloadPrevValue`|Previous data|textarea| |128000| | |
|`PayloadSchema`|Schema for event payload|textarea| |128000| | |
|`ProfileIdValue`|ProfileId in the event|string| |4000| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`SourceObjectDeveloperName`|Source entity developer name|string| |4000| | |
|`TraceIdValue`|TraceId of the request|string| |4000| | |
|`TriggerEntity`|Triggering entity|textarea| |128000| | |

