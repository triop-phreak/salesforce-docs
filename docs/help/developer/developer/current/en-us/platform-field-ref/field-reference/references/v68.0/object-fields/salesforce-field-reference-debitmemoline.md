---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f2c3b491634146ff8cb63794514c380177c24a423c3991ce330e6ee9a577877
title: DebitMemoLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-debitmemoline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-debitmemoline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d8b9ee310afcfbb4a7bc3f9713086d13b83fcaf075d934e3400b4537404e64c
products:
  - Salesforce Platform
---

# DebitMemoLine

Represents the additional charge amount that the buyer must pay for the product, service, or debit memo line tax that’s related to the debit memo. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DebitMemoLine in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingAddressId`|Debit Memo Address ID|reference| |18| | |
|`CalculationStatus`|Calculation Status|picklist| |255| | |
|`ChargeAmount`|Charge Amount|currency| | |18|2|
|`CorpCurrencyCnvChargeAmt`|Corporate Currency Converted Charge Amount|double| | |18|6|
|`CorpCurrencyCnvTotalTaxAmt`|Corporate Currency Converted Total Tax Amount|double| | |18|6|
|`CorporateCurrencyCvsnDate`|Corporate Currency Conversion Date|date| | | | |
|`CorporateCurrencyCvsnRate`|Corporate Currency Conversion Rate|double| | |18|10|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DebitMemoId`|Debit Memo ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`FuncCrcyCnvChargeAmount`|Functional Currency Converted Charge Amount|double| | |18|6|
|`FuncCrcyCnvTotalTaxAmt`|Functional Currency Converted Total Tax Amount|double| | |18|6|
|`FunctionalCurrencyCvsnDate`|Functional Currency Conversion Date|date| | | | |
|`FunctionalCurrencyCvsnRate`|Functional Currency Conversion Rate|double| | |18|10|
|`Id`|Debit Memo Line ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`LineAmount`|Line Amount|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`ShipFromAddressId`|Debit Memo Address ID|reference| |18| | |
|`ShippingAddressId`|Debit Memo Address ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxAmount`|Tax Amount|currency| | |18|2|
|`TaxDocumentNumber`|Tax Document Number|string| |255| | |
|`TaxEffectiveDate`|Tax Effective Date|date| | | | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |

## DebitMemoLineHistory

History for tracked fields of DebitMemoLine.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DebitMemoLineId`|Debit Memo Line ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Debit Memo Line History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

