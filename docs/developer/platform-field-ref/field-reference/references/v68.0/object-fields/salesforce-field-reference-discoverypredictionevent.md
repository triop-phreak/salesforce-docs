---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47aeb048929f97e8e08443f66789caab4a088d33f23803e193a771c96627582a
title: DiscoveryPredictionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-discoverypredictionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-discoverypredictionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03288703dbe092eb64907ef656a8ec556c278449a7544fd8c4cc6c1cbf93f9c6
products:
  - Salesforce Platform
---

# DiscoveryPredictionEvent

Notifies subscribers when Einstein Discovery has written prediction history results. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DiscoveryPredictionEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualValue`|Actual Value|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`GoalId`|Goal ID|string| |255| | |
|`HasError`|Has Error|boolean| | | | |
|`ModelId`|Discovery Model ID|string| |255| | |
|`PredictedValue`|Predicted Value|string| |255| | |
|`PredictionTime`|Prediction Time|datetime| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RunId`|Run ID|string| |255| | |
|`TargetEntity`|Target Entity|string| |255| | |
|`TargetField`|Target Field|string| |255| | |
|`TargetId`|Target Id|string| |255| | |
|`ValueType`|Value Type|string| |255| | |

