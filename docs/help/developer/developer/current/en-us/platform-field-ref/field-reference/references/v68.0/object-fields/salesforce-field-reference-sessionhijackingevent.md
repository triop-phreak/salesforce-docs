---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7589f5ff0a2e70cf6e5620b4c3590028501db06eb37d6e66538e3c8081d529ac
title: SessionHijackingEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sessionhijackingevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sessionhijackingevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cd070390f8b1c42d8e0624e00a3e8463016eff4a28ab9571af0a0895c67c61b
products:
  - Salesforce Platform
---

# SessionHijackingEvent

Tracks when unauthorized users gain ownership of a Salesforce user’s session with a stolen session identifier. To detect such an event, Salesforce evaluates how significantly a user’s current browser fingerprint diverges from the previously known fingerprint using a probabilistically inferred significance of change. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SessionHijackingEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentIp`|Current IP Address|string| |39| | |
|`CurrentPlatform`|Current Platform|string| |255| | |
|`CurrentScreen`|Current Screen|string| |255| | |
|`CurrentUserAgent`|Current User Agent|textarea| |1000| | |
|`CurrentWindow`|Current Window|string| |255| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`PreviousIp`|Previous IP Address|string| |39| | |
|`PreviousPlatform`|Previous Platform|string| |255| | |
|`PreviousScreen`|Previous Screen|string| |255| | |
|`PreviousUserAgent`|Previous User Agent|textarea| |1000| | |
|`PreviousWindow`|Previous Window|string| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|Event Data|textarea| |10000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

