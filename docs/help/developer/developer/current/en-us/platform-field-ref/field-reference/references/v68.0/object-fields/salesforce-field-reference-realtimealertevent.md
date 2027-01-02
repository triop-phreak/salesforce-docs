---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e26d759e533c9d337fd520ea4b92d9f591034f4379180c02a7de5eb7f22ea30
title: RealtimeAlertEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-realtimealertevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-realtimealertevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 340aebb5cd73560d56934323ddbd7c1bd46539729a1715bc0c671dec174a4f6c
products:
  - Salesforce Platform
---

# RealtimeAlertEvent

Notifies subscribers of Amazon CloudWatch alarm events from your Service Cloud Voice Amazon Connect instance. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RealtimeAlertEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |512| | |
|`EventDateTime`|Event Date Time|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`Name`|Name|string| |80| | |
|`Payload`|Payload|textarea| |32768| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Severity`|Severity|string| |16| | |
|`Source`|Source|string| |80| | |

