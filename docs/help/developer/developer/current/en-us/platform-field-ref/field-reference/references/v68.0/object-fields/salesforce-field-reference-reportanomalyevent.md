---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b685320b0aae0d7dbba9fe44cb579c951a6aae494739edb77cb64260c8ef54
title: ReportAnomalyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reportanomalyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reportanomalyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d52f827432d3803e377403643643264d4416131534c6420aad095d41d4bb34b2
products:
  - Salesforce Platform
---

# ReportAnomalyEvent

Tracks anomalies in how users run or export reports, including unsaved reports. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ReportAnomalyEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Report`|Report ID|string| |18| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|Event Data|textarea| |10000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

