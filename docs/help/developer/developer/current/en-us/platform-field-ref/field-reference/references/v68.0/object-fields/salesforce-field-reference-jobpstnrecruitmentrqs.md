---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddd455b286077800b836a4a75171108179d304158f24c06634bf2fee22ff69af
title: JobPstnRecruitmentRqs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-jobpstnrecruitmentrqs.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-jobpstnrecruitmentrqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ee90feaeb14b3af927e3406b2f1d2ad944b4b5c9ff251016a698408666533a3
products:
  - Salesforce Platform
---

# JobPstnRecruitmentRqs

Represents a junction between a job position and a recruitment requisition. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see JobPstnRecruitmentRqs in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`Id`|Job Position Recruitment Requisition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionId`|Job Position ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RecruitmentRequisitionId`|Recruitment Requisition ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## JobPstnRecruitmentRqsHistory

History for tracked fields of JobPstnRecruitmentRqs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Job Position Recruitment Requisition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPstnRecruitmentRqsId`|Job Position Recruitment Requisition ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

