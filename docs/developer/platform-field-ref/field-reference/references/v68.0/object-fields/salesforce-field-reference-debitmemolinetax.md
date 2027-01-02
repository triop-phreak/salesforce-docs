---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f866da35d8a15e79a9244c15e268e6e636e552008c5dbcecd0313735b9fa71db
title: DebitMemoLineTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-debitmemolinetax.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-debitmemolinetax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1dc63ebef0cd25c8b2a6919f61eebd7c27c34d5e0658d15f48ad6098a581bbc
products:
  - Salesforce Platform
---

# DebitMemoLineTax

Represents the tax information for a debit memo line. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DebitMemoLineTax in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingAddressId`|Debit Memo Address ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DebitMemoLineId`|Debit Memo Line ID|reference| |18| | |
|`DebitMemoLineTaxNumber`|Name|string| |255| | |
|`Description`|Description|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Debit Memo Line Tax ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JurisdictionTaxCode`|Jurisdiction Tax Code|string| |255| | |
|`JurisdictionTaxName`|Jurisdiction Tax Name|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`ShipFromAddressId`|Debit Memo Address ID|reference| |18| | |
|`ShippingAddressId`|Debit Memo Address ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxAmount`|Tax Amount|currency| | |18|2|
|`TaxRate`|Tax Rate|percent| | |5|2|
|`TaxTransactionNumber`|Tax Transaction Number|string| |255| | |

## DebitMemoLineTaxHistory

History for tracked fields of DebitMemoLineTax.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DebitMemoLineTaxId`|Debit Memo Line Tax ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Debit Memo Line Tax History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

