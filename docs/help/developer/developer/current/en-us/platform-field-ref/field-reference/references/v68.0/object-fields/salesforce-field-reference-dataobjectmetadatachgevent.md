---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 437e74f4c51e29a5597c5f494d738b49a3bfdd0dbd558637877782e14b98f331
title: DataObjectMetadataChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataobjectmetadatachgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataobjectmetadatachgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a9328c4283a5b36c1d62c78636ab5621c2f6d1c2e4a78711e8419c3bea9ddb3
products:
  - Salesforce Platform
---

# DataObjectMetadataChgEvent

Notifies subscribers of a metadata change within Data Cloud for these objects: Data Lake, Data Model, and Calculated Insight. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DataObjectMetadataChgEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentValue`|Current metadata|textarea| |128000| | |
|`EventCreationDate`|Event creation time|datetime| | | | |
|`EventPublishDate`|Event published time|datetime| | | | |
|`EventType`|Type of Data Cloud Event|string| |4000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`PreviousValue`|Previous metadata|textarea| |128000| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`SchemaVersion`|Schema version|string| |4000| | |
|`SourceTableDeveloperName`|Source entity developer name|string| |4000| | |
|`Trigger`|Trigger (Insert/Update/Delete) that caused this event|string| |4000| | |

