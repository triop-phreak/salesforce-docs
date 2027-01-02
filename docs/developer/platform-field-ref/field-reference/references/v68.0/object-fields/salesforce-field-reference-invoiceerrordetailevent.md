---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd2c234141d90e690a8e70ccf5875bb6df07fd0b2d2236e924a3e65f7597721b
title: InvoiceErrorDetailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoiceerrordetailevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoiceerrordetailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d018a3f02ae1be23108978ce2516245c2d9c4f4146acf660ca3f020e7e8176d3
products:
  - Salesforce Platform
---

# InvoiceErrorDetailEvent

Contains information about errors that occurred during the processing of a /commerce/billing/invoices request. This object is included in an `InvoiceProcessedEvent` message. You can't subscribe to `InvoiceErrorDetailEvent` directly. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InvoiceErrorDetailEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|string| |1000| | |
|`ErrorSourceId`|Error Source ID|reference| |18| | |
|`EventUuid`|Event UUID|string| |36| | |

