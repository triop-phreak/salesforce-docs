---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2cbaff3c418d1d2485d282e374d732f1dd72964998d68da863ef5a8623926eb
title: ConcurLongRunApexErrEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-concurlongrunapexerrevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-concurlongrunapexerrevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c073a4a41ae68d6f8bb4c04aef65a653cc465df6159421e88c2e9e731006b131
products:
  - Salesforce Platform
---

# ConcurLongRunApexErrEvent

Notifies subscribers of errors that occur when a Salesforce org exceeds the concurrent long-running Apex limit. If a high volume of these events occur concurrently in an org, we may rate limit the events based on resource availability. Event log files, which are the predecessor of Real-time Event Monitoring, provide a list of Apex-related events. For more information, see Apex-related EventLogFile events. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ConcurLongRunApexErrEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentValue`|Current Value|int|9| | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LimitValue`|Limit Value|int|9| | | |
|`LoginKey`|Login Key|string| |24| | |
|`Quiddity`|Quiddity|string| |50| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestId`|Jetty Request ID|string| |18| | |
|`RequestUri`|Request URI|string| |5000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

