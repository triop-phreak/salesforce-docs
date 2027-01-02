---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1250cb3ce3ce1e51b15f0878551514780e6e7b15e39c4e8aa197b6734dd24100
title: InvoiceLineTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoicelinetax.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoicelinetax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 915c35c82bea67e4038ae1bfebf86c7222d288556852ef30d6272b8d7b0985c6
products:
  - Salesforce Platform
---

# InvoiceLineTax

Represents tax information of an invoice line of type Tax. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InvoiceLineTax in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingAddressId`|Invoice Address Group ID|reference| |18| | |
|`ConvertedNegAmount`|Converted Negative Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Invoice Line Tax ID|id| |18| | |
|`InvoiceLineId`|Invoice Line ID|reference| |18| | |
|`InvoiceLineTaxNumber`|Name|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`NetCreditsApplied`|Net Credits Applied|currency| | |18|2|
|`NetPaymentsApplied`|Net Payments Applied|currency| | |18|2|
|`ShipFromAddressId`|Invoice Address Group ID|reference| |18| | |
|`ShippingAddressId`|Invoice Address Group ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxAmount`|Tax Amount|currency| | |18|2|
|`TaxCode`|Tax Code|string| |255| | |
|`TaxDocumentNumber`|Tax Document Number|string| |255| | |
|`TaxEffectiveDate`|Tax Effective Date|date| | | | |
|`TaxExemptAmount`|Tax Exempt Amount|currency| | |18|2|
|`TaxName`|Tax Name|string| |255| | |
|`TaxProcessingStatus`|Tax Processing Status|picklist| |255| | |
|`TaxRate`|Tax Rate|percent| | |5|2|
|`TaxTransactionNumber`|Tax Transaction Number|string| |255| | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |

## InvoiceLineTaxFeed

Feed tracking for InvoiceLineTax.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## InvoiceLineTaxHistory

History for tracked fields of InvoiceLineTax.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Invoice Line Tax History ID|id| |18| | |
|`InvoiceLineTaxId`|Invoice Line Tax ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

