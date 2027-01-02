---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd248979afa8c239fae2ef81b899344639b5bd120601c80ce7f016ce7a857f04
title: WorkCapacityLimit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workcapacitylimit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workcapacitylimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9eeb5c288c236a48734859dc7bdc4b334625d3d07e71883ee6e628512f124a65
products:
  - Salesforce Platform
---

# WorkCapacityLimit

Represents the capacity limit in a specific service territory for a workstream or for the whole service territory in a given period. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkCapacityLimit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workcapacitylimit.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CapacityLimitRelaxation`|Limit Override Policy|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Work Capacity Limit ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFriday`|Friday|boolean| | | | |
|`IsMonday`|Monday|boolean| | | | |
|`IsSaturday`|Saturday|boolean| | | | |
|`IsSunday`|Sunday|boolean| | | | |
|`IsSvcTerrOnlyLimit`|Service Territory Limit|boolean| | | | |
|`IsThursday`|Thursday|boolean| | | | |
|`IsTuesday`|Tuesday|boolean| | | | |
|`IsWednesday`|Wednesday|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LimitationUnits`|Limitation Units|picklist| |255| | |
|`LimitationValue`|Limitation Value|double| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`ServiceTerritoryId`|Territory ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SvcApptField`|Service Appointment Field|picklist| |255| | |
|`SvcApptFieldValDplyNm`|Field Value Display Name|string| |255| | |
|`SvcApptFieldValue`|Field Value|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimePeriod`|Time Period|picklist| |255| | |
|`WorkCapacityLimitNumber`|Limit Number|string| |255| | |

## WorkCapacityLimitFeed

Feed tracking for WorkCapacityLimit.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## WorkCapacityLimitHistory

History for tracked fields of WorkCapacityLimit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Work Capacity Limit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WorkCapacityLimitId`|Work Capacity Limit ID|reference| |18| | |

## WorkCapacityLimitShare

Sharing for WorkCapacityLimit.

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

