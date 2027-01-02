---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a7697b0463e4010b293eeb3a2ab681176ad0d2a4f9916dd05dc33c1cf3c8d96
title: PaymentLineInvoiceLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentlineinvoiceline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentlineinvoiceline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15b272df961ca81fa1fb1c67ab5d6722463bc37040c8f9f1202f430dad343752
products:
  - Salesforce Platform
---

# PaymentLineInvoiceLine

Represents information about a payment line that's applied to or unapplied from an invoice line. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentLineInvoiceLine in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|2|
|`AppliedDateTime`|Applied Date Time|datetime| | | | |
|`AppliedImpactAmount`|Applied Impact Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`EffectiveDateTime`|Effective Date Time|datetime| | | | |
|`Id`|Payment Line Invoice Line ID|id| |18| | |
|`ImpactAmount`|Impact Amount|currency| | |18|2|
|`InvoiceLineBalance`|Invoice Line Balance|currency| | |18|2|
|`InvoiceLineId`|Invoice Line ID|reference| |18| | |
|`InvoiceLineTaxId`|Invoice Line Tax ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`PaymentBalance`|Payment Balance|currency| | |18|2|
|`PaymentId`|Payment ID|reference| |18| | |
|`PaymentLineInvoiceLineNumber`|Name|string| |255| | |
|`RelatedPaymentLineInvcLineId`|Payment Line Invoice Line ID|reference| |18| | |
|`SettlementType`|Settlement Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnappliedDateTime`|Unapplied Date Time|datetime| | | | |
|`UnappliedStatus`|Unapplied Status|picklist| |255| | |

## PaymentLineInvoiceLineHistory

History for tracked fields of PaymentLineInvoiceLine.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Line Invoice Line History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentLineInvoiceLineId`|Payment Line Invoice Line ID|reference| |18| | |

