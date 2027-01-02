---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ded625737c79105f4c0d59cfff90dcae69edf7f2c39c4b77900f5238fe958f
title: GuestUserAnomalyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-guestuseranomalyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-guestuseranomalyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 771ec22555990b63aedbe37484062d6b1b7722b10f05c2307f4ab690e871d127
products:
  - Salesforce Platform
---

# GuestUserAnomalyEvent

Tracks data access anomalies that are caused by guest user permission misconfiguration. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GuestUserAnomalyEvent in the *Platform Events Developer Guide*.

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
|`RequestedEntities`|Requested Entities|textarea| |131000| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|Security Event Data|textarea| |131000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SoqlCommands`|SOQL Commands|textarea| |131000| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`TotalControllerEvents`|Total Controller Events|int|9| | | |
|`UserAgent`|Current User Agent|string| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|Current User Type|string| |255| | |
|`Username`|Username|string| |255| | |

