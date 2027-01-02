---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 222e3fba8db81fa96526709850b16e4b6287aa32421d08da804f3caf3ec93008
title: HealthScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthscore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5128afdaaa7f37c067cb9431d5af36533921a9f07b18962161a4151710806464
products:
  - Salesforce Platform
---

# HealthScore

Represents a subject’s score for a specific score category. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthScore in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Age`|Age|int|9| | | |
|`AgeBand`|Age Band|picklist| |40| | |
|`AssessmentYear`|Assessment Year|int|9| | | |
|`CareProgramEnrolleeId`|Care Program Enrollee ID|reference| |18| | |
|`ConditionCategoryCount`|Condition Category Count|int|9| | | |
|`ConditionCategoryList`|Condition Category List|textarea| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentScore`|Current Score|double| | |10|4|
|`CurrentScoreDate`|Current Score Date|datetime| | | | |
|`Gender`|Gender|picklist| |40| | |
|`HierCondCategoryCodeList`|Hierarchical Condition Category Code List|textarea| |255| | |
|`Id`|Health Score ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSubjectDisabled`|Is Subject Disabled|boolean| | | | |
|`IsSubjectInstitutionalized`|Institutionalized Subject|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Health Score Name|string| |255| | |
|`PreviousScore`|Previous Score|double| | |10|4|
|`PreviousScoreDate`|Previous Score Date|datetime| | | | |
|`ScoreAndDate`|Score and Date|string| |255| | |
|`ScoreCategoryId`|Score Category ID|reference| |18| | |
|`ScoreChangePercent`|Score Change Percent|percent| | |5|2|
|`ScoredAccountId`|Account ID|reference| |18| | |
|`ScoredContactId`|Contact ID|reference| |18| | |
|`ScoredLeadId`|Lead ID|reference| |18| | |
|`SubjectId`|Subject ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## HealthScoreFeed

Feed tracking for HealthScore.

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

## HealthScoreHistory

History for tracked fields of HealthScore.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthScoreId`|Health Score ID|reference| |18| | |
|`Id`|Health Score History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

