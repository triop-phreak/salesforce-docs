---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7aad27ec4de7ca61686c91f84b5d3ade036330d23be0c105bdbf3940a57b005
title: RecruitmentRequisition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recruitmentrequisition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recruitmentrequisition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd2ea15aeb444539911412a77b793811cd4399178ae4753208a058739ddc55f6
products:
  - Salesforce Platform
---

# RecruitmentRequisition

Represents a formal request to recruit for a position or a provider vacancy. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecruitmentRequisition in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanTemplateId`|Action Plan Template ID|reference| |18| | |
|`ApprovalDateTime`|Approval Date Time|datetime| | | | |
|`ApprovalStatus`|Approval Status|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultPostingLanguage`|Default Posting Language|picklist| |40| | |
|`ExpectedHireDate`|Expected Hire Date|date| | | | |
|`ExternalVacancyTitle`|External Vacancy Title|string| |255| | |
|`Id`|Recruitment Requisition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Requisition Identifier|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RequisitionType`|Requisition Type|picklist| |255| | |
|`State`|State|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VacancyCount`|Vacancy Count|int|9| | | |
|`VacancyDescription`|Vacancy Description|textarea| |4000| | |
|`VacancyTitle`|Vacancy Title|string| |255| | |
|`VacancyType`|Vacancy Type|picklist| |40| | |

## RecruitmentRequisitionHistory

History for tracked fields of RecruitmentRequisition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Recruitment Requisition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RecruitmentRequisitionId`|Recruitment Requisition ID|reference| |18| | |

## RecruitmentRequisitionShare

Sharing for RecruitmentRequisition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

