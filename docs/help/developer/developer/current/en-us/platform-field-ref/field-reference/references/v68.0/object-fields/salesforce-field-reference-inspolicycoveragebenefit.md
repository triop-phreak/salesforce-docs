---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e01b63414b25a22cb7bd28b5efebc9f481ab3d37a165e2e921b1e6b4014c0f15
title: InsPolicyCoverageBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inspolicycoveragebenefit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inspolicycoveragebenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 480ca7cf1eb69744ab9a62bd549d97d10fafef6c43a63591a8a8255223f53578
products:
  - Salesforce Platform
---

# InsPolicyCoverageBenefit

Represents information about the insurance policy coverage benefits. This object is available in API version 62 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsPolicyCoverageBenefit in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitTermGroupId`|Product Component Group ID|reference| |18| | |
|`BenefitTermId`|Product ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Policy Coverage Benefit ID|id| |18| | |
|`InsPolicyCoverageNetworkId`|Insurance Policy Coverage Network ID|reference| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsPolicyCoverageBenefitHistory

History for tracked fields of InsPolicyCoverageBenefit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Coverage Benefit History ID|id| |18| | |
|`InsPolicyCoverageBenefitId`|Insurance Policy Coverage Benefit ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

