---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d47409ea82ae8257e1a5852b1460593f81288c5ba0558717a9f56d0e99bd1a4
title: WorkCapacityUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workcapacityusage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workcapacityusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14b7f7cc128ab40ff2ff7bb63fd155ae66142f4b3d18a604a016a4081b135201
products:
  - Salesforce Platform
---

# WorkCapacityUsage

Represents the capacity usage in a specific service territory for a workstream or for the whole service territory in a given period. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkCapacityUsage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workcapacityusage.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AvailCapacityHours`|Available Capacity (in hours)|double| | |18|2|
|`CapacityLimitRelaxation`|Limit Override Policy|string| |255| | |
|`ConsumptionToLimitRatio`|Consumption to Limit Ratio (%)|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Work Capacity Usage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSvcTerrOnlyLimit`|Service Territory Limit|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LimitationPercentage`|Limitation (in percentage)|double| | |18|2|
|`LimitationUnits`|Limitation Units|picklist| |255| | |
|`LimitationValue`|Limitation (in hours)|double| | |18|2|
|`OriginalLimit`|Original Limitation|double| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`ServiceTerritoryId`|Territory ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SvcApptField`|Service Appointment Field|picklist| |255| | |
|`SvcApptFieldValDplyNm`|Field Value Display Name|string| |255| | |
|`SvcApptFieldValue`|Field Value|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeConsumedInHours`|Time Consumed (in hours)|double| | |18|0|
|`TimeConsumedInMinutes`|Time Consumed (in minutes)|double| | |18|2|
|`TimePeriod`|Time Period|picklist| |255| | |
|`WcuUniqueField1`|WcuUniqueField1|string| |255| | |
|`WcuUniqueField2`|WcuUniqueField2|string| |255| | |
|`WorkCapacityUsageNumber`|Usage Number|string| |255| | |

## WorkCapacityUsageFeed

Feed tracking for WorkCapacityUsage.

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

## WorkCapacityUsageShare

Sharing for WorkCapacityUsage.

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

