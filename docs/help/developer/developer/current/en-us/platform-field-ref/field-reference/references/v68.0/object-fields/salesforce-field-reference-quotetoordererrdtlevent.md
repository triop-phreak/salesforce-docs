---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2457e24963010c85e5453f170aa5b003ef287377697e5ec47c4aab3c9f01fbbf
title: QuoteToOrderErrDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotetoordererrdtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotetoordererrdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6816f4c56db58af90123969a5641aab5fa140de807ebfce490b4fd1c6c6335a9
products:
  - Salesforce Platform
---

# QuoteToOrderErrDtlEvent

Contains information about any errors that occurred while processing the /actions/standard/createOrderFromQuote REST request. One QuoteToOrderErrDtlEvent record is created for each error that occurred. This object is included in an `QuoteToOrderCompletedEvent` message. You can't subscribe to `QuoteToOrderErrDtlEvent` directly. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see QuoteToOrderErrDtlEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|textarea| |2000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`PrimaryRecordId`|Primary Record ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RevenueTransactionErrLogId`|Revenue Transaction Error Log ID|reference| |18| | |

