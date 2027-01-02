---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc60fa39d5e005ebe218ac61a5e748c4ec9468704e26126b096cb84e01201f08
title: CreditMemoProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-creditmemoprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-creditmemoprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65250c676ad029bd33c074fd93de3cc992f08827db71ac220b9ad46ab1157d39
products:
  - Salesforce Platform
---

# CreditMemoProcessedEvent

Notifies subscribers when the process started by the /commerce/invoicing/credit-memos request is complete. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CreditMemoProcessedEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CrMemoProcessErrDtlEvents`|Credit Memo Processed Error Detail Event ID|complexvalue| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoId`|Credit Memo ID|reference| |18| | |
|`ErrorDetails`|Error Details|string| |2000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsSuccess`|Success|boolean| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

