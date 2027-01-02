---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5c1f59beec26afc08c048c98977e21766df5c1c850bd281a5312d474f919e78
title: CareDiagnosis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carediagnosis.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carediagnosis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b17f460f72c5fdeb193cd6a5b53102f5b1a2586f9c0f000703c5ddbd715b56b0
products:
  - Salesforce Platform
---

# CareDiagnosis

Represents the details of a diagnosis including code type, name, and description. One or more care diagnoses can be associated with a care request.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareDiagnosis in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRequestCaseId`|Case ID|reference| |18| | |
|`CareRequestId`|Care Request ID|reference| |18| | |
|`CodeDescription`|Code Description|string| |255| | |
|`CodeType`|Code Type|picklist| |40| | |
|`CodeTypeIdentifier`|Code Type ID|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiagnosisCodeId`|Healthcare Diagnosis ID|reference| |18| | |
|`DiagnosisCodeSetId`|diagnosis codeset ID|reference| |18| | |
|`DischargeCode`|Discharge Code|string| |32| | |
|`DischargeCodeDescription`|Discharge Code Description|string| |255| | |
|`DischargeCodeType`|Discharge Code Type|picklist| |40| | |
|`DischargeCodeTypeIdentifier`|Discharge Code Type ID|string| |255| | |
|`DischargeDiagnosisCodeId`|Healthcare Diagnosis ID|reference| |18| | |
|`DischargeDiagnosisEffectiveDate`|Discharge Diagnosis Effective Date|date| | | | |
|`DischargeDiagnosisEndDate`|Discharge Diagnosis End Date|date| | | | |
|`DischrgeDiagnosisCodeSetId`|discharge diagnosis codeset ID|reference| |18| | |
|`EffectiveDate`|Effective Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`HealthConditionId`|Health Condition ID|reference| |18| | |
|`Id`|Care Diagnosis ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDischargeDiagnosisPrimary`|Primary Discharge Diagnosis|boolean| | | | |
|`IsModifiedDiagnosisPrimary`|Modified Primary Diagnosis|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ModifiedCode`|Modified Code|string| |32| | |
|`ModifiedCodeDescription`|Modified Code Description|string| |255| | |
|`ModifiedCodeType`|Modified Code Type|picklist| |40| | |
|`ModifiedCodeTypeIdentifier`|Modified Code Type ID|string| |255| | |
|`ModifiedDiagnosisCodeId`|Healthcare Diagnosis ID|reference| |18| | |
|`ModifiedDiagnosisCodeSetId`|modified diagnosis codeset ID|reference| |18| | |
|`ModifiedEffectiveDate`|Modified Effective Date|date| | | | |
|`ModifiedEndDate`|Modified End Date|date| | | | |
|`Name`|Name|string| |255| | |
|`PresentOnAdmission`|Present On Admission|picklist| |40| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CareDiagnosisFeed

Feed tracking for CareDiagnosis.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## CareDiagnosisHistory

History for tracked fields of CareDiagnosis.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareDiagnosisId`|Care Diagnosis ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Diagnosis History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

