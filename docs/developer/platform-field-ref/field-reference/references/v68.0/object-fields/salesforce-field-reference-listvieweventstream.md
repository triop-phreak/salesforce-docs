---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26f4dc0c80293ff94e5329619fa0ebb5c0ce27b38d3cb91811a389d3faabde72
title: ListViewEventStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listvieweventstream.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listvieweventstream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06153ac418257643a3eb74bb7c6f61e7cfe131828992df2b0601cdcd2622150e
products:
  - Salesforce Platform
---

# ListViewEventStream

Tracks actions related to list views in Lightning Experience, Salesforce Classic, or the API. For example, the event captures when a user runs or exports a list view. It doesn’t capture list view events of Setup entities. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ListViewEventStream in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppName`|Application Name|string| |255| | |
|`ColumnHeaders`|Name of Columns|string| |10000| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventSource`|Event Source|picklist| |255| | |
|`EventUuid`|Event UUID|string| |36| | |
|`ExecutionIdentifier`|Execution Identifier|string| |80| | |
|`FilterCriteria`|Filter Criteria|json| |250000| | |
|`ListViewId`|List View ID|string| |18| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`Name`|Name|string| |40| | |
|`NumberOfColumns`|Number of Columns|int|9| | | |
|`OrderBy`|Order By|string| |255| | |
|`OwnerId`|Owner|string| |18| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`QueriedEntities`|Queried Entities|string| |1000| | |
|`Records`|Records|json| |250000| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RoleId`|Role ID|reference| |18| | |
|`RowsProcessed`|Rows Processed|double| | |18|0|
|`Scope`|Scope|string| |255| | |
|`Sequence`|Sequence|int|9| | | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

