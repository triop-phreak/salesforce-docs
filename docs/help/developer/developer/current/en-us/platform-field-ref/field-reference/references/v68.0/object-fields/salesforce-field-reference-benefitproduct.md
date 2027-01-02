---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b2fe428cbccf31787e4bb131ad9e5f3e398a61edb24b8124b127dc56e98a2b4
title: BenefitProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefitproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefitproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3c197207e7c547f1d93ff2a03ae252576f9ccdabe54016dfc8cf299bce37c9f
products:
  - Salesforce Platform
---

# BenefitProduct

Represents a product or benefit authorized for delivery under a public sector program benefit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BenefitProduct in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitId`|Benefit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Benefit Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## BenefitProductHistory

History for tracked fields of BenefitProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitProductId`|Benefit Product ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Benefit Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

