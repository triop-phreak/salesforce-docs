---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af440a0615e7c9f8bfe0c2f329ece6313e702ddc6974fa51568e9ff5685dc12f
title: NegInvcLineProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-neginvclineprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-neginvclineprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb73a8f6aa7f063ecc9172e3db23663dcdfc947f86a429e985042958ba9b5f7
products:
  - Salesforce Platform
---

# NegInvcLineProcessedEvent

Notifies subscribers when a negative invoice line is converted to a credit memo. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see NegInvcLineProcessedEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CrMemoProcessErrDtlEvents`|Credit Memo Processed Error Detail Event ID|complexvalue| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoId`|Credit Memo ID|reference| |18| | |
|`ErrorDetails`|Error Details|string| |2000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`IsAutomatedNegativeInvoiceLineConversion`|Automated Negative Invoice Line Conversion|boolean| | | | |
|`IsSuccess`|Success|boolean| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

