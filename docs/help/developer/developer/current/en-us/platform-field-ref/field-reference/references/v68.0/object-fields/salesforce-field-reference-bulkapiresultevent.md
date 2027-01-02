---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a6b4213d15c4a23c3b3863ea79799062e943be179b84f7e535c140e1510123e
title: BulkApiResultEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-bulkapiresultevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-bulkapiresultevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c571ef88403e9abe41d1eeb37dad4f1804873c7afd86cd12797307e73df2456
products:
  - Salesforce Platform
---

# BulkApiResultEvent

Tracks when a user downloads the results of a Bulk API or Bulk API 2.0 request.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BulkApiResultEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`Query`|Query|string| |10000| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

