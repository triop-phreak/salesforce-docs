---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c56f36c3c956f780b1f341d2f655c2fa9953b9eca4c74db76f7ffde64e38d89c
title: InvoiceProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoiceprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoiceprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f59d3d363c06fb42895deca1e2134db6a99036bbd3c76b94faac2f5f8194c0
products:
  - Salesforce Platform
---

# InvoiceProcessedEvent

Notifies subscribers when the process started by the /commerce/billing/invoices request is complete. The process groups billing schedules by grouping keys and creates one invoice per grouping key. InvoiceProcessedEvent is a top-level object that contains a list of InvoiceProcessedDetailEvents, where each detail event represents an attempt to create one invoice. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InvoiceProcessedEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`InvoiceErrorDetailEvent`|Invoice Error Detail Event ID|complexvalue| | | | |
|`InvoiceProcessedDetailEvents`|Invoice Processed Detail Event ID|complexvalue| | | | |
|`IsSuccess`|Success|boolean| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

