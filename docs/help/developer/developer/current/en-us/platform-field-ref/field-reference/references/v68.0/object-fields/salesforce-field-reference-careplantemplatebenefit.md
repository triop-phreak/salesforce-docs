---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d0e1faddaee818a790f725793f44453feb3e248200685234537514b02cb55dd
title: CarePlanTemplateBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careplantemplatebenefit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careplantemplatebenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 310ce8c2276bf09ad7cdd8f0d92dc6386b6946e1e56daf36a7a43b3f7b46dd52
products:
  - Salesforce Platform
---

# CarePlanTemplateBenefit

Represents a junction between a care plan template and a benefit. This object stores the benefit details of a care plan. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CarePlanTemplateBenefit in the *Case Management Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitId`|Benefit ID|reference| |18| | |
|`CarePlanTemplateId`|Care Plan Template ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Care Plan Template Benefit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Priority`|Priority|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CarePlanTemplateBenefitHistory

History for tracked fields of CarePlanTemplateBenefit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarePlanTemplateBenefitId`|Care Plan Template Benefit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Plan Template Benefit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

