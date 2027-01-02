---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f0fdc9ce4e257d7f3ae55e7fb7c5d4f81d332b50a1654e0e265c5fcabc3ea78
title: TaxTreatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taxtreatment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taxtreatment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f746d977d639ad912cb32be2d0a51c17a2bd69dc788883d926295abcd2ecf61
products:
  - Salesforce Platform
---

# TaxTreatment

A tax treatment contains details about how Salesforce and external engines calculate taxes, and the tax engine to use for tax calculation. The IsTaxable field determines whether tax is calculated for the product in the transaction. The tax code, tax engine, and product code are sent via API to the external tax calculation service. When you invoice an order item that has a tax treatment, the invoice line inherits the tax treatment from the order item’s related billing schedule. The invoice line’s TaxCode field is populated based on the code that the tax engine used for calculation. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaxTreatment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxtreatment.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Tax Treatment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTaxable`|Is Taxable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`Name`|Tax Treatment Name|string| |255| | |
|`ProductCode`|Product Code|string| |80| | |
|`ProductId`|Product ID|reference| |18| | |
|`ShouldUseTaxTreatmentItems`|Use Tax Treatment Items|boolean| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxCode`|Tax Code|string| |80| | |
|`TaxEngineId`|Tax Engine ID|reference| |18| | |
|`TaxPolicyId`|Tax Policy ID|reference| |18| | |

## TaxTreatmentHistory

History for tracked fields of TaxTreatment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Tax Treatment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |

