---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c46b8103b41672e015a08a505141c7065eb265f6b24e0becfb72bc2b270c19ae
title: AIScoringStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiscoringstatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiscoringstatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fd2c1a57dae0a620f46eae50930d576f81c78a48350fb7a3a0415b34f8d44c6
products:
  - Salesforce Platform
---

# AIScoringStatusEvent

Notifies subscribers when the scoring job started by the /services/data/{release version}/connect/aiaccelerator/predictions REST request, executed in asynchronous mode, is complete.

For more information, see AIScoringStatusEvent in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiScoringRequestResponse`|AI Scoring Request Response|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event Uuid|string| |36| | |
|`PrimaryResponseRecordList`|Primary Response Record List|textarea| |32000| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`SecondaryResponseRecordList`|Secondary Response Record List|textarea| |32000| | |
|`Status`|Status|picklist| |255| | |
|`StatusDescription`|Status Description|string| |255| | |

