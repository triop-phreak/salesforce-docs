---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42c3ada45f82c66fce4a76b5304d7882e1a87bab869f74ed1b80a697ca63e40e
title: SchedulingConstraint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-schedulingconstraint.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-schedulingconstraint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f929f69fa1da276d921a0d92907f35c6062def1b88c7533408e1514ac7369980
products:
  - Salesforce Platform
---

# SchedulingConstraint

Represents scheduling constraints on each service resource. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SchedulingConstraint](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_schedulingconstraint.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BreakEarliestStartTime`|Earliest Break Start Time|time| | | | |
|`BreakLatestStartTime`|Latest Break Start Time|time| | | | |
|`CalculationMode`|Calculation Mode|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Scheduling Constraint ID|id| |18| | |
|`IsAllTravelIncluded`|Include All Travel|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLunchBreaksIncluded`|Include Lunch Breaks|boolean| | | | |
|`IsResourceAbsencesIncluded`|Include Resource Absences|boolean| | | | |
|`IsTravelFromHomeExcluded`|Exclude Travel From Home|boolean| | | | |
|`IsTravelToHomeExcluded`|Exclude Travel To Home|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxContractValueForPayPeriod`|Max Contract Value For Pay Period|double| | |10|2|
|`MaxNonstandardShiftsPerMonth`|Maximum Non-Standard Shifts Per Month|int|9| | | |
|`MaxShiftsPerDay`|Maximum Shifts Per Day|int|9| | | |
|`MaxShiftsPerMonth`|Maximum Shifts Per Month|int|9| | | |
|`MaxShiftsPerWeek`|Maximum Shifts Per Week|int|9| | | |
|`MaxWorkHrPerShftPerWk`|Maximum Working Hours Per Shift Per Work Activities|double| | |10|2|
|`MaxWorkingHoursPerDay`|Maximum Working Hours Per Day|double| | |10|2|
|`MaxWorkingHoursPerMonth`|Maximum Working Hours Per Month|double| | |10|2|
|`MaxWorkingHoursPerWeek`|Maximum Working Hours Per Week|double| | |10|2|
|`MinContractValueForPayPeriod`|Min Contract Value For Pay Period|double| | |10|2|
|`Name`|Name|string| |200| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ResourceAbsenceFieldToSum`|Resource Absence Field to Include in Sum|string| |80| | |
|`RestTimeMinutes`|Minimum Rest Time Between Shifts In Minutes|int|9| | | |
|`SvcAppointmentFieldToSum`|Service Appointment Field to Include in Sum|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## SchedulingConstraintShare

Sharing for SchedulingConstraint.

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

