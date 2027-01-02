---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ec850673e7e4658c91417919c81f359f94f61d58df781282b774df03039ad62
title: AIPredictionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aipredictionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aipredictionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ff5e49f76a30cfc0d8437b0eb9a2c9bb9816c501dea80d2507e832290ccd567
products:
  - Salesforce Platform
---

# AIPredictionEvent

Notifies subscribers when an Einstein feature, such as Prediction Builder or Case Classification, has written prediction results back to a target object and AI prediction field. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AIPredictionEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Confidence`|AI Insight Value Confidence|double| | |5|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`FieldName`|AI Predicted Field API Name|string| |255| | |
|`HasError`|AI Has Error|boolean| | | | |
|`InsightId`|AI Record Insight ID|string| |18| | |
|`PredictionEntityId`|AI Insight Value ID|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`TargetId`|AI Predicted Object ID|string| |18| | |

