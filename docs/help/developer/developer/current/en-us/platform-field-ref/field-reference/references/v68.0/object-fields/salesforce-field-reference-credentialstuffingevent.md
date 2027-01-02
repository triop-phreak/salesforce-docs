---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6a33ee54e4c64a405f9065d81644e77f6a0fb98026c6f63379118a7ebe211ef
title: CredentialStuffingEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-credentialstuffingevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-credentialstuffingevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 728094fb59e01e9379b6e02ab04c1ec56c8a0b12ebe538ff2afa9d8f61e93116
products:
  - Salesforce Platform
---

# CredentialStuffingEvent

Tracks when a user successfully logs into Salesforce during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CredentialStuffingEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcceptLanguage`|Accept-Language Header|string| |255| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginKey`|Login Key|string| |24| | |
|`LoginType`|Login Type|picklist| |255| | |
|`LoginUrl`|Login URL|string| |255| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Score`|Score|double| | |12|6|
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`UserAgent`|User Agent|textarea| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

