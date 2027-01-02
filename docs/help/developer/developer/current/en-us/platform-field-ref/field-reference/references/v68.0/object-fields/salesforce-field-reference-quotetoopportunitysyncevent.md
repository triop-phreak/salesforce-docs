---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 014d871514bc4025fff67f3e261e402a12380d844c27e543fbbb9e347c0b463b
title: QuoteToOpportunitySyncEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotetoopportunitysyncevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotetoopportunitysyncevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09177cb0f3c2724c9bb177d6fb41b7c9a195437e5c4697f52c69002bce4beaea
products:
  - Salesforce Platform
---

# QuoteToOpportunitySyncEvent

Represents an asynchronous quote to opportunity synchronization event. It tracks whether the sync succeeded or failed and notifies associated subscribers upon completion. This object is available in API version XX.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuoteToOpportunitySyncEvent in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|textarea| |2000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`HasErrors`|Has Errors|boolean| | | | |
|`OpportunityRecordId`|Opportunity ID|reference| |18| | |
|`QuoteRecordId`|Quote ID|reference| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |
|`RevenueTransactionErrLogId`|Revenue Transaction Error Log ID|reference| |18| | |

