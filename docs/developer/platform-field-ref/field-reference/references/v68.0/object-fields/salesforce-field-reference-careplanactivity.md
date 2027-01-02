---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8ba4148b85715f7f5d28e79cdcc805d9131b2554d23e8910cbe7584394e1c5c
title: CarePlanActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careplanactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careplanactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a8cd390403e1a843442e6fadc0d127e195690969b0dd300a24a62125e850ca2
products:
  - Salesforce Platform
---

# CarePlanActivity

Represents a planned action that’s part of a care plan. For example, knowledge campaigns, physiotherapy appointments, medication regimens, etc. This object is a child object of CarePlan. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CarePlanActivity in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityCodeId`|Activity Code ID|reference| |18| | |
|`ActivityTimingId`|Activity Timing ID|reference| |18| | |
|`ActivityType`|Activity Type|picklist| |40| | |
|`AdministeredProductCodeId`|Administered Product Code ID|reference| |18| | |
|`AdministeredProductId`|Medication ID|reference| |18| | |
|`CarePlanId`|Care Plan ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DailyDoseQuantity`|Daily Dose Quantity|double| | |18|0|
|`DailyDoseUnitId`|Unit of Measure ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`Id`|Care Plan Activity ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Care Plan Activity Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProhibitedActivity`|Prohibited Activity|picklist| |40| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`ReferenceTaskId`|Activity ID|reference| |18| | |
|`ScheduleDescription`|Schedule Description|string| |255| | |
|`ScheduledPeriodEndDateTime`|Scheduled Period End Date|datetime| | | | |
|`ScheduledPeriodStartDateTime`|Scheduled Period Start Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusReasonCodeId`|Status Reason Code ID|reference| |18| | |
|`SuppliedQuantity`|Supplied Quantity|double| | |18|0|
|`SuppliedQuantityUnitId`|Unit of Measure ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CarePlanActivityHistory

History for tracked fields of CarePlanActivity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarePlanActivityId`|Care Plan Activity ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Plan Activity History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CarePlanActivityShare

Sharing for CarePlanActivity.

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

