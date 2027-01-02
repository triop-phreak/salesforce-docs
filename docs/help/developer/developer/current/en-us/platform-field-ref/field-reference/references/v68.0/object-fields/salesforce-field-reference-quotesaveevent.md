---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aa30701f4cab8b65d19abf9b196ac66d1baceb4049b2d55a2fd86af804cfc80
title: QuoteSaveEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotesaveevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotesaveevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e35ae43f2355722068383c138223356ac77fb198f39c25635fddb067de93028e
products:
  - Salesforce Platform
---

# QuoteSaveEvent

Notifies subscribers that the process started by the /actions/standard/quotesaveevent request is complete. If the process is successful, use this event to learn about the updated quote. If the request isn't successful, use this event to learn about the errors and how to fix them. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuoteSaveEvent in the *Platform Events Developer Guide* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`HasErrors`|Has Errors|boolean| | | | |
|`QuoteId`|Reference Entity ID|reference| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

