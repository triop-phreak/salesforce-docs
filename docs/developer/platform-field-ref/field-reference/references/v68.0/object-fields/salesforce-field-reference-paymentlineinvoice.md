---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad4c948d6ee1de1f22fdde76e91b3b55a40cac19b05c3d53328ff6e35cc20e4
title: PaymentLineInvoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentlineinvoice.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentlineinvoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0ebfd2aaf2cf7e1c1b8a89206d7befd8629ffe02535c1476a843732d4411540
products:
  - Salesforce Platform
---

# PaymentLineInvoice

Represents a payment allocated to or unallocated from an invoice. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentLineInvoice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlineinvoice.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`AppliedDate`|Applied Date|datetime| | | | |
|`AssociatedAccountId`|Account ID|reference| |18| | |
|`AssociatedPaymentLineId`|Payment Line Invoice ID|reference| |18| | |
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`EffectiveImpactAmount`|Effective Impact Amount|currency| | |18|2|
|`HasBeenUnapplied`|Has Been Unapplied|picklist| |255| | |
|`Id`|Payment Line Invoice ID|id| |18| | |
|`ImpactAmount`|Impact Amount|currency| | |18|2|
|`InvoiceId`|Invoice ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`PaymentBalance`|Payment Balance|currency| | |18|2|
|`PaymentId`|Payment ID|reference| |18| | |
|`PaymentLineInvoiceNumber`|Payment Line Invoice Number|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnappliedDate`|Unapplied Date|datetime| | | | |

## PaymentLineInvoiceHistory

History for tracked fields of PaymentLineInvoice.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Line Invoice History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentLineInvoiceId`|Payment Line Invoice ID|reference| |18| | |

