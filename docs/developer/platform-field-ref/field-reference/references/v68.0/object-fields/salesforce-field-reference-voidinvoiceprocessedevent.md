---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b7ef6b689c5906003a0a8c73cfb69b0d6a3cf960d3def26aa3a190c8d41b68c
title: VoidInvoiceProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voidinvoiceprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voidinvoiceprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa34f4d05f5e41e2f2a3a066b718f7cb5159e7545ba312694cc2010591ac1abe
products:
  - Salesforce Platform
---

# VoidInvoiceProcessedEvent

Notifies subscribers when the process started by the `/commerce/invoicing/invoices/{invoiceId}/actions/void` request is complete. The request attempts to void an invoice by crediting an invoice and changing its status to Voided, which prevents further changes. This object is available in API version 55.0 and later. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see VoidInvoiceProcessedEvent in the *Billing Guide* and *Platform Events Developer Guide*.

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

