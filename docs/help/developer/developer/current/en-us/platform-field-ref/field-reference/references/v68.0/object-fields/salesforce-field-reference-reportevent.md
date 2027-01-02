---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e81a85bb6ef84f8afd97c7731e7a6f8af948eec63630934bbd417bdfbf0c9a48
title: ReportEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reportevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reportevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14419a5d4b71dc5529f4c5431fb3159ac0c24b94285ff550a40e90627804e76
products:
  - Salesforce Platform
---

# ReportEvent

Tracks when reports are run in your org. You can use ReportEvent in a transaction security policy. ReportEvent is a big object that stores the event data of ReportEventStream. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ReportEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionName`|Action Name|string| |255| | |
|`BotSessionIdentifier`|Bot Session Identifier|string| |255| | |
|`ColumnHeaders`|Name of Columns|string| |10000| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DashboardId`|Dashboard ID|reference| |18| | |
|`DashboardName`|Dashboard Name|string| |80| | |
|`Description`|Description|string| |255| | |
|`DisplayedFieldEntities`|Displayed Field Entities|string| |10000| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventSource`|Event Source|picklist| |255| | |
|`ExecutionIdentifier`|Execution Identifier|string| |80| | |
|`ExportFileFormat`|Export File Format|string| |80| | |
|`Format`|Format|picklist| |255| | |
|`GroupedColumnHeaders`|Name of Grouped Columns|string| |10000| | |
|`Id`|Report Event ID|id| |18| | |
|`IsScheduled`|Is Scheduled|boolean| | | | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`Name`|Name|string| |80| | |
|`NumberOfColumns`|Number of Columns|int|9| | | |
|`Operation`|Operation|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`QueriedEntities`|Queried Entities|string| |1000| | |
|`Records`|Records|json| |250000| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReportId`|Report ID|reference| |18| | |
|`RoleId`|Role ID|reference| |18| | |
|`RowsProcessed`|Rows Processed|double| | |18|0|
|`Scope`|Scope|string| |80| | |
|`Sequence`|Sequence|int|9| | | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

