---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8227d2cd91ea3601378fdd4afc723b85a3f4de2b61469549e4f14c69e2c8a18
title: AssessmentQuestionResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assessmentquestionresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assessmentquestionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3c2678a8c987e2e6a5a630f9b0af0b22981255005bd51de4dcdbc1345595d17
products:
  - Salesforce Platform
---

# AssessmentQuestionResponse

Stores the responses submitted to an assessment. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AssessmentQuestionResponse in the *Education Cloud Developer Guide* and *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssessmentId`|Assessment ID|reference| |18| | |
|`AssessmentQuestionId`|Assessment Question Version ID|reference| |18| | |
|`ChoiceValue`|Choice Value|textarea| |1000| | |
|`ComplianceStatus`|Compliance Status|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyValue`|Currency Value|currency| | |18|0|
|`DateTimeValue`|Date Time Value|datetime| | | | |
|`DateValue`|Date Value|date| | | | |
|`DecimalResponseValue`|Decimal Response Value|double| | |12|2|
|`ExtlAssessmentQuestionText`|External Assessment Question Text|textarea| |32000| | |
|`ExtlResponseValueIdentifier`|External Response Value Identifier|string| |255| | |
|`Id`|Assessment Question Response ID|id| |18| | |
|`IntegerResponseValue`|Integer Response Value|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTrueOrFalseValue`|Boolean Value|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginType`|Origin Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentAsmtQuestionVersionId`|Assessment Question Version ID|reference| |18| | |
|`RespondentTimezone`|Respondent Timezone|string| |255| | |
|`ResponseText`|Response Text|textarea| |131072| | |
|`ResponseType`|Response Type|string| |50| | |
|`ResponseValue`|Response Value|textarea| |131072| | |
|`ResponseValueScore`|Response Value Score|double| | |12|2|
|`ReviewerId`|Reviewer ID|reference| |18| | |
|`ReviewerRoleId`|Reviewer Role ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeValue`|Time Value|time| | | | |

## AssessmentQuestionResponseFeed

Feed tracking for AssessmentQuestionResponse.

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

## AssessmentQuestionResponseHistory

History for tracked fields of AssessmentQuestionResponse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssessmentQuestionResponseId`|Assessment Question Response ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Assessment Question Response History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AssessmentQuestionResponseShare

Sharing for AssessmentQuestionResponse.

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

