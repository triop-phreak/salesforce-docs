---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21742bed56b4c6f6a6a69e9a7ae8137d47530f22cc8f156ba2c355813e3b8933
title: InvoiceProcPymtExclEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoiceprocpymtexclevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoiceprocpymtexclevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26511bb9c3826c0152fa245ce249acc44451a6be5f2a17998a2e8c3882923fd2
products:
  - Salesforce Platform
---

# InvoiceProcPymtExclEvent

Represents the notification to the subscribers regarding the results of `/commerce/invoicing/invoices/collection/actions/generate` request to generate an invoice from billing schedules without processing payments. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InvoiceProcPymtExclEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`InvoiceErrorDetailEvent`|Invoice Processed Payment Excluded Event Invoice Error Detail Event|textarea| |32000| | |
|`InvoiceProcDetailEventList`|Invoice Processed Detail Events|textarea| |32000| | |
|`IsSuccess`|Success|boolean| | | | |
|`PaymentExclusionReason`|Payment Exclusion Reason|string| |100| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

