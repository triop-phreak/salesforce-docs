---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2144828165669109183a6e6005f6ac19288419d0047732b967363bcfb7456234
title: InvoiceProcessedDetailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoiceprocesseddetailevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoiceprocesseddetailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f56a3f4a56066ebda46fe34e9c81566ab596124a53fa005401d0347c3181ec1
products:
  - Salesforce Platform
---

# InvoiceProcessedDetailEvent

Notifies subscribers of the results of an attempt to create an invoice from billing schedules as part of /commerce/billing/invoices. InvoiceProcessedDetailEvent contains the results of an attempt to create an invoice from one or more billing schedules that share a grouping key. Each InvoiceProcessedDetailEvent for an action is grouped within the parent object InvoiceProcessedEvent. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InvoiceProcessedDetailEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`InvoiceErrorDetailEvents`|Invoice Error Detail Event ID|complexvalue| | | | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`InvoiceStatus`|Invoice Status|string| |50| | |
|`IsSuccess`|Success|boolean| | | | |

