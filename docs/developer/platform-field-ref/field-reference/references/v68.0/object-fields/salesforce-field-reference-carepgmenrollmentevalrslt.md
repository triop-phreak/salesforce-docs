---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f318c7c868b54584294530a1492a8be7ca13cf06aafa8ea50892ad16277da93c
title: CarePgmEnrollmentEvalRslt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carepgmenrollmentevalrslt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carepgmenrollmentevalrslt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49c07e71fb39f26dbd8456d08dcf526c5ed1893db6075e0e7f2469e1e30f6f9d
products:
  - Salesforce Platform
---

# CarePgmEnrollmentEvalRslt

Represents the result of an evaluation done to assess the eligibility of a participant enrolling for a research study or care program. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CarePgmEnrollmentEvalRslt in the *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareProgramEligibilityRuleId`|Care Program Eligibility Rule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EnrolleeReferenceRecordId`|Enrollee Reference Record ID|reference| |18| | |
|`EvaluationIdentifier`|Evaluation Identifier|string| |40| | |
|`Id`|Care Program Enrollment Evaluation Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLatestEvaluation`|Latest Evaluation|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Reason`|Reason|string| |255| | |
|`RefRecordIdentifierList`|Reference Record Identifier List|string| |255| | |
|`Result`|Result|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CarePgmEnrollmentEvalRsltHistory

History for tracked fields of CarePgmEnrollmentEvalRslt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarePgmEnrollmentEvalRsltId`|Care Program Enrollment Evaluation Result ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Program Enrollment Evaluation Result History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CarePgmEnrollmentEvalRsltShare

Sharing for CarePgmEnrollmentEvalRslt.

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

