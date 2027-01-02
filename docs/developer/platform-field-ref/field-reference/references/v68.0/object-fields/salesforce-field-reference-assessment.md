---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 839b08d1d7d2ec17cfaac50680e846cafa27e4e83ce9ee3c6ed3f6b38466ba27
title: Assessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assessment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2535521a154818c8266d49c2f4d25fa1fd25a71cf195bf773ad661d345ca8776
products:
  - Salesforce Platform
---

# Assessment

Stores the header data for an assessment. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Assessment in the *Education Cloud Developer Guide* and *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicantId`|Applicant ID|reference| |18| | |
|`AssessmentLanguage`|Assessment Language|string| |255| | |
|`AssessmentRating`|Assessment Rating|picklist| |40| | |
|`AssessmentStatus`|Assessment Status|picklist| |40| | |
|`AssessmentStatusReason`|Assessment Status Reason|picklist| |40| | |
|`AssessmentSummary`|Assessment Summary|textarea| |131072| | |
|`AssessorId`|Assessor ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`Comments`|Comments|textarea| |131072| | |
|`CompletedDateTime`|Completed Date|datetime| | | | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveDateTime`|Effective Date|datetime| | | | |
|`ExpirationDateTime`|Expiration Date|datetime| | | | |
|`ExternalAssessmentDefId`|External Assessment Definition ID|reference| |18| | |
|`Id`|Assessment ID|id| |18| | |
|`Identifier`|Identifier|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSavedForLater`|Saved For Later|boolean| | | | |
|`IsSuggestedAssessment`|Suggested Assessment|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OmniProcessId`|Omni Process ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Assessment ID|reference| |18| | |
|`ResponseContextId`|Response Context ID|reference| |18| | |
|`SubmittedById`|User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## AssessmentFeed

Feed tracking for Assessment.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## AssessmentHistory

History for tracked fields of Assessment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssessmentId`|Assessment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Assessment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AssessmentShare

Sharing for Assessment.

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

