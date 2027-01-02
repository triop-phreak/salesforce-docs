---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 744ac2aab854d61bcbe706c9157f1831b9786200db9045c41f6bd8ee215b17aa
title: LoginAnomalyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loginanomalyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loginanomalyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4a6ba8b295d0edbafca6d6167be95c8a48a1ffd67f4df0f1d1c14e4a1b763d3
products:
  - Salesforce Platform
---

# LoginAnomalyEvent

This entity detects data access anomalies that are caused by potentially malicious login actions. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoginAnomalyEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`FeatureContribution`|FeatureContribution|double| | |12|6|
|`FeatureName`|FeatureName|string| |100| | |
|`FeatureValue`|FeatureValue|double| | |12|6|
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|SecurityEventData|textarea| |131000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

