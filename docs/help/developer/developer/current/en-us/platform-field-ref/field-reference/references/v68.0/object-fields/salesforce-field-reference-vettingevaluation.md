---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0048c30679150766df5640d8615410a015cb3b9e0d4aa40c39ade0b905b8088
title: VettingEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-vettingevaluation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-vettingevaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09af41a29ed3a547f5ec615281ee5affca2c9bc397aa98f6dfde0c3f4078379c
products:
  - Salesforce Platform
---

# VettingEvaluation

Represents the evaluation of a candidate based on a vetting procedure. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see VettingEvaluation in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanId`|Action Plan ID|reference| |18| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`CandidateId`|Subject ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`Id`|Vetting Evaluation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Outcome`|Outcome|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VettingEndDateTime`|Vetting End Date time|datetime| | | | |
|`VettingStartDateTime`|Vetting Start Date time|datetime| | | | |

## VettingEvaluationHistory

History for tracked fields of VettingEvaluation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Vetting Evaluation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`VettingEvaluationId`|Vetting Evaluation ID|reference| |18| | |

## VettingEvaluationShare

Sharing for VettingEvaluation.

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

