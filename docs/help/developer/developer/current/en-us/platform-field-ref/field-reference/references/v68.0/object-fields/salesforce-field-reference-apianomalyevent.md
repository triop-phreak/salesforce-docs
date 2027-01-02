---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2409d6a131a39488c82600310c063d7eafff9ae99a1e1d1c4415d09d0fc0de6
title: ApiAnomalyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apianomalyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apianomalyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d94bb28a31bef3d26484d46e1e6ee42d843654f07511d1659ce81f36177d20fe
products:
  - Salesforce Platform
---

# ApiAnomalyEvent

Track anomalies in how users make API calls. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApiAnomalyEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginKey`|Login Key|string| |24| | |
|`Operation`|Operation|string| |255| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`QueriedEntities`|Queried Entities|string| |1000| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |255| | |
|`RowsProcessed`|Rows Processed|double| | |18|0|
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|Event Data|textarea| |10000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`Uri`|Uri|string| |255| | |
|`UserAgent`|User Agent|string| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

