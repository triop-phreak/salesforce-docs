---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b36ba649f5aa4e0d328273b1a0574958fe50be9dee6e2dd594ba7847754f11c1
title: CrMemoProcessErrDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-crmemoprocesserrdtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-crmemoprocesserrdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52bd5a81b54372fb21873f9c5c4edaf3abcc0c7862b973ec3e1ed61bc8b00d13
products:
  - Salesforce Platform
---

# CrMemoProcessErrDtlEvent

Contains information about errors that occurred while creating or applying a credit memo as part of a request. This object is included in a CreditInvoiceProcessedEvent, CreditMemoProcessedEvent, NegInvcLineProcessedEvent, or VoidInvoiceProcessedEvent message. You can't subscribe to CrMemoProcessErrDtlEvent directly. This object is available in API versions 55.0–58.0. In API version 58.0, this field returns a null result. See the `ErrorDetails` field on the `CreditInvoiceProcessedEvent`, `CreditMemoProcessedEvent`, `NegInvcLineProcessedEvent`, or `VoidInvoiceProcessedEvent` object for error information.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CrMemoProcessErrDtlEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|string| |1000| | |
|`ErrorSourceId`|Error Source ID|reference| |18| | |
|`EventUuid`|Event UUID|string| |36| | |

