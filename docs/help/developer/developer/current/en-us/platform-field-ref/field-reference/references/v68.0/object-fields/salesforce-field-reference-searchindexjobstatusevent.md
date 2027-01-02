---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e005f57e3a759ce205ad2fbbb117a31f88d08915bf3a397c6275f3e1a1883c46
title: SearchIndexJobStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-searchindexjobstatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-searchindexjobstatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f58a6dcaf3629ed65bd8fca6d05cc3ea695050cb8986e2c8222439fcd2bb223
products:
  - Salesforce Platform
---

# SearchIndexJobStatusEvent

Notifies subscribers of changes to the status of the Data Cloud search index job, such as index refresh status and index run-time status. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SearchIndexJobStatusEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|Search Index API Name|string| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error code for last run|string| |4000| | |
|`EventCreationDate`|Event creation date|datetime| | | | |
|`EventPublishDate`|Event publish date|datetime| | | | |
|`EventType`|Type of the event|string| |4000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IndexRefreshedOn`|Last Refreshed Date|datetime| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RuntimeStatus`|Last Run Status|string| |4000| | |
|`SchemaVersion`|Schema version of event|string| |4000| | |

