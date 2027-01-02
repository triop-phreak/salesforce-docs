---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f0fcec2ff5ec32d777772c90d5db9707a4c46b099de1f8b00113fa959df69b0
title: CreditInvoiceProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-creditinvoiceprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-creditinvoiceprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61dcdcd8503a19df31fefeb4ee5463d1e9658a1a58ff6ac4266e49a28dd12674
products:
  - Salesforce Platform
---

# CreditInvoiceProcessedEvent

Notifies subscribers when the process started by the /commerce/invoicing/invoices/{invoiceId}/actions/credit request is complete. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CreditInvoiceProcessedEvent in the *Billing Guide* and *Platform Events Developer Guide*.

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
|`IsSuccess`|Success|boolean| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

