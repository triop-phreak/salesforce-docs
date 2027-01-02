---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a816343135ff3cca1c895b624898e7e7187245f35c967fd9baca52cee48bcfaf
title: EntityMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-entitymilestone.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-entitymilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40aa9cf0df18f7b14cfda18e6e456b1003eb42e8732b12666b0b3ccfdcde1742
products:
  - Salesforce Platform
---

# EntityMilestone

Represents a required step in a customer support process on a work order. The Salesforce user interface uses the term “object milestone. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EntityMilestone](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitymilestone.htm) in the *Energy and Utilities Cloud Developer Guide*, *Field Service Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualElapsedTimeInDays`|Actual Elapsed Time (Days)|double| | |6|2|
|`ActualElapsedTimeInHrs`|Actual Elapsed Time (Hours)|double| | |6|2|
|`ActualElapsedTimeInMins`|Actual Elapsed Time (Mins)|int|9| | | |
|`AssignedToId`|User ID|reference| |18| | |
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`CompletionDate`|Completion Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ElapsedTimeInDays`|Elapsed Time (Days)|double| | |6|2|
|`ElapsedTimeInHrs`|Elapsed Time (Hours)|double| | |6|2|
|`ElapsedTimeInMins`|Elapsed Time (Mins)|int|9| | | |
|`Id`|Object Milestone ID|id| |18| | |
|`IsCompleted`|Completed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsViolated`|Violation|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MilestoneTypeId`|Milestone ID|reference| |18| | |
|`Name`|Object Milestone Name|string| |255| | |
|`ParentEntityId`|ID|reference| |18| | |
|`SlaProcessId`|Entitlement Process ID|reference| |18| | |
|`StartDate`|Start Date|datetime| | | | |
|`StoppedTimeInDays`|Stopped Time (Days)|double| | |6|2|
|`StoppedTimeInHrs`|Stopped Time (Hours)|double| | |6|2|
|`StoppedTimeInMins`|Stopped Time (Mins)|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetDate`|Target Date|datetime| | | | |
|`TargetResponseInDays`|Target Response (Days)|double| | |6|2|
|`TargetResponseInHrs`|Target Response (Hours)|double| | |6|2|
|`TargetResponseInMins`|Target Response (Mins)|int|9| | | |
|`TimeRemainingInDays`|Time Remaining (Days)|double| | |6|2|
|`TimeRemainingInHrs`|Time Remaining (Hour:Min)|string| |10| | |
|`TimeRemainingInMins`|Time Remaining (Min:Sec)|string| |10| | |
|`TimeSinceTargetInDays`|Time Since Target (Days)|double| | |6|2|
|`TimeSinceTargetInHrs`|Time Since Target (Hour:Min)|string| |10| | |
|`TimeSinceTargetInMins`|Time Since Target (Min:Sec)|string| |10| | |

## EntityMilestoneFeed

Feed tracking for EntityMilestone.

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

## EntityMilestoneHistory

History for tracked fields of EntityMilestone.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EntityMilestoneId`|Object Milestone ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Object Milestone History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

