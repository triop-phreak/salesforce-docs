---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d598a880acd1e4af1ceb36d0ae4472aa37efe51ebbd745a0e7e6577bb7bed977
title: SrcPredJobStatusChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-srcpredjobstatuschgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-srcpredjobstatuschgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6cc2ee503fee07de02aef5cd72cc1aa6c9aa90a51089522981bc0ca953d55ab
products:
  - Salesforce Platform
---

# SrcPredJobStatusChgEvent

Notifies subscribers that the Data Cloud prediction job’s status is changed. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SrcPredJobStatusChgEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error code for last run|string| |4000| | |
|`EventCreationDate`|Event creation date|datetime| | | | |
|`EventPublishDate`|Event publish date|datetime| | | | |
|`EventType`|Type of the event|string| |4000| | |
|`EventUuid`|Event Uuid|string| |36| | |
|`LastRefreshDate`|Last Refreshed Date|datetime| | | | |
|`LastRunStatus`|Last Run Status|string| |4000| | |
|`LastRunTime`|Last Run Time|datetime| | | | |
|`OutputDloName`|API Name of the output DLO|string| |4000| | |
|`PredictionApiName`|Prediction API Name|string| |4000| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`RowsProcessed`|Number of rows last processed|long|18| | | |
|`RowsUpdated`|Number of rows last updated|long|18| | | |
|`SchemaVersion`|Schema version of event|string| |4000| | |

