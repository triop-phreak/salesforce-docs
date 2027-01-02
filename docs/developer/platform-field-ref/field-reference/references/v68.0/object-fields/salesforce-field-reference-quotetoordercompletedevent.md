---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26018855e16ddcd8885d0b231074e3491dccd8d275da2b0bdbd815d0e5f05daa
title: QuoteToOrderCompletedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotetoordercompletedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotetoordercompletedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97713c7e3678af4f0ece1d5fce26b13b39d452268a706dd247f5947342bbd001
products:
  - Salesforce Platform
---

# QuoteToOrderCompletedEvent

Notifies subscribers when the /actions/standard/createOrderFromQuote REST request is complete. If the request is successful, use this event to learn about the Order record. If the request isn’t successful, use this event to learn about the errors associated with the request. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuoteToOrderCompletedEvent in the *Platform Events Developer Guide* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`HasErrors`|Has Errors|boolean| | | | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderNumber`|Order Number|string| |255| | |
|`OriginalActionType`|Original Action Type|picklist| |255| | |
|`QuoteToOrderErrorDetailEvents`|Quote To Order Error Detail Event ID|complexvalue| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

