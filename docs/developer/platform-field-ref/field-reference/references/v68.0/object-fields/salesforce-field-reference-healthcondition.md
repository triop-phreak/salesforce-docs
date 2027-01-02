---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 870f5c243c36ca290abc2fcae1811fc376de2260fca86691c7242d22bd458153
title: HealthCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthcondition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthcondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e830655048a7cffdb3b6c9170e119c6ec817c98b6bdc69e8dea6d8bcc0b609c0
products:
  - Salesforce Platform
---

# HealthCondition

Represents a clinical condition, problem, or any clinically relevant occurrence that is a matter of concern. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthCondition in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AbatementEndDateTime`|Abatement Period End|datetime| | | | |
|`AbatementStartDateTime`|Abatement Period Start|datetime| | | | |
|`AssertionSourceId`|Assertion Source ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`ClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`ConditionCodeId`|Code Set Bundle ID|reference| |18| | |
|`ConditionStatus`|Condition Status|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiagnosticStatus`|Diagnostic Status|picklist| |40| | |
|`DiagnosticStatusCategory`|Diagnostic Status Category|picklist| |255| | |
|`ExtlProblemDefIdentifier`|External Problem Definition Identifier|string| |255| | |
|`Id`|Health Condition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OnsetEndDateTime`|Onset Period End|datetime| | | | |
|`OnsetStartDateTime`|Onset Period Start|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`ProblemDefinitionId`|Problem Definition ID|reference| |18| | |
|`ProblemDescription`|Problem Description|textarea| |32000| | |
|`ProblemName`|Problem Name|string| |255| | |
|`RecordCreationDateTime`|Record Creation Time|datetime| | | | |
|`RecordCreatorId`|Record Creator ID|reference| |18| | |
|`RelatedHealthConditionId`|Health Condition ID|reference| |18| | |
|`RelatedHealthConditionType`|Related Health Condition Type|picklist| |255| | |
|`ReportDate`|Report Date|datetime| | | | |
|`Severity`|Severity|picklist| |40| | |
|`SiteId`|Code Set Bundle ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`StageId`|Code Set Bundle ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## HealthConditionFeed

Feed tracking for HealthCondition.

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

## HealthConditionHistory

History for tracked fields of HealthCondition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthConditionId`|Health Condition ID|reference| |18| | |
|`Id`|Health Condition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HealthConditionShare

Sharing for HealthCondition.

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

