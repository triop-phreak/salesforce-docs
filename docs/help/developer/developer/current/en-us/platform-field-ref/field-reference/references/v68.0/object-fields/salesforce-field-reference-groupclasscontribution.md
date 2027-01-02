---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f42e6c6ad92eee2fea0564ab8fe58fa7f02fa745ca555280b9f1869963ca816
title: GroupClassContribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-groupclasscontribution.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-groupclasscontribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8652f3b382c46205e4e1a8bb45e6a21796b5cfe3049048e0ac6892253930855
products:
  - Salesforce Platform
---

# GroupClassContribution

Represents employer or group contributions for GroupClass members and their dependents on a per product category such as medical, dental, or vision. Child object of GroupClass. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GroupClassContribution in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|0|
|`ContractGroupPlanId`|Contract Group Plan ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`GroupBenefitProductCategory`|Group Benefit Product Category|picklist| |40| | |
|`GroupClassId`|Group Class ID|reference| |18| | |
|`Id`|Group Class Contribution ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberType`|Member Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`Percentage`|Percentage|percent| | |3|0|
|`ProductCategoryId`|Category ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## GroupClassContributionHistory

History for tracked fields of GroupClassContribution.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GroupClassContributionId`|Group Class Contribution ID|reference| |18| | |
|`Id`|Group Class Contribution History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

