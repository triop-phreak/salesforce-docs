---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2e98e860cfbabe73fd9983b83fb1e50ef60f9eabbb0e2c514af94877a05d936
title: CareMetricTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caremetrictarget.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caremetrictarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f56275375c83b8099f6b82e9e61805dd352e09a1364d1bcb1cf3f24089f7553c
products:
  - Salesforce Platform
---

# CareMetricTarget

Represents the expected care metrics at an org level and patient level. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareMetricTarget in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CodeId`|Code Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DetailRatioDenominator`|Ratio Denominator|double| | |18|6|
|`DetailRatioNumerator`|Ratio Numerator|double| | |18|6|
|`DetailRatioUnitId`|Unit of Measure ID|reference| |18| | |
|`DetailString`|Value Description|string| |255| | |
|`DueDuration`|Due Duration|double| | |18|6|
|`DueDurationUnitId`|Unit of Measure ID|reference| |18| | |
|`EndDate`|End Date|date| | | | |
|`GoalAssignmentId`|Goal Assignment ID|reference| |18| | |
|`Id`|Care Metric Target ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOutcomePositive`|Outcome positive|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowerLimit`|Lower Limit|double| | |18|6|
|`MeasureCodeId`|Measure Code ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`NumericValue`|Numeric Value|double| | |18|6|
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetedOutcome`|Targeted Outcome|picklist| |255| | |
|`Type`|Type|picklist| |255| | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`UpperLimit`|Upper Limit|double| | |18|6|

## CareMetricTargetFeed

Feed tracking for CareMetricTarget.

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

## CareMetricTargetHistory

History for tracked fields of CareMetricTarget.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareMetricTargetId`|Care Metric Target ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Metric Target History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CareMetricTargetShare

Sharing for CareMetricTarget.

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

