---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eca7c9070f999b3e16ff0e504e365d2f9255577fe46076d26e4f730c1c6bd1d2
title: ActionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionplan.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d0035232fce362e848565cfe1fbcc0e6692c960c524ae17e6b4ac57f73807a9
products:
  - Salesforce Platform
---

# ActionPlan

Represents the instance of an action plan, a set of tasks created from an action plan template. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionPlan](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplan.htm) in the *Agentforce Life Sciences Developer Guide*, *Emergency Response Management Object Reference*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanState`|Status|picklist| |40| | |
|`ActionPlanTemplateVersionId`|Action Plan Template Version ID|reference| |18| | |
|`ActionPlanType`|Action Plan Type|picklist| |255| | |
|`ActualEndDate`|Actual End Date|date| | | | |
|`ActualStartDate`|Actual Start Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayOrder`|Display Order|int|9| | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Action Plan ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsUsingHolidayHours`|Skip Nonwork Days|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessType`|Process Type|picklist| |40| | |
|`RecordCreationType`|Record Creation Type|picklist| |255| | |
|`RecurringScheduleId`|Recurrence Schedule ID|reference| |18| | |
|`ScheduleFrequency`|Schedule Frequency|string| |50| | |
|`ShouldAllowOverride`|Should Allow Override|boolean| | | | |
|`StartDate`|Start Date|date| | | | |
|`StatusCode`|Status Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetId`|Target Record ID|reference| |18| | |
|`Version`|Version|string| |255| | |

## ActionPlanFeed

Feed tracking for ActionPlan.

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

## ActionPlanShare

Sharing for ActionPlan.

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

