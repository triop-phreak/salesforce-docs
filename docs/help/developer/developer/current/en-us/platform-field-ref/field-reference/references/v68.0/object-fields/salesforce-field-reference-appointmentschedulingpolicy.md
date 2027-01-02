---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec1619a08f8162f7cc61f2d6218f79ce0fb3e2fd335ae9e61cf7079390625e1d
title: AppointmentSchedulingPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appointmentschedulingpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appointmentschedulingpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5788c33279ac6d07c5aad62fa041f0ca80df398a3a8e9eae94f63d5359d4df10
products:
  - Salesforce Platform
---

# AppointmentSchedulingPolicy

Represents a set of rules for scheduling appointments using Salesforce Scheduler. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppointmentSchedulingPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appointmentschedulingpolicy.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppointmentStartTimeInterval`|Appointment Start Time Interval|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`ExtCalEventHandlerId`|Class ID|reference| |18| | |
|`Id`|Appointment Scheduling Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOrgDefault`|Is Default|boolean| | | | |
|`IsSvcTerrOpHoursWithShiftsUsed`|Use service territory’s operating hours with shifts|boolean| | | | |
|`IsSvcTerritoryMemberShiftUsed`|Use service territory member’s shift|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`ShouldConsiderCalendarEvents`|Check Salesforce Calendar for Resource Availability|boolean| | | | |
|`ShouldEnforceExcludedResource`|Ignore Excluded Service Resources|boolean| | | | |
|`ShouldEnforceRequiredResource`|Include Only Required Service Resources|boolean| | | | |
|`ShouldMatchSkill`|Match Skills|boolean| | | | |
|`ShouldMatchSkillLevel`|Match Skill Levels|boolean| | | | |
|`ShouldRespectVisitingHours`|Enforce Account's Visiting Hours|boolean| | | | |
|`ShouldUsePrimaryMembers`|Include Primary Service Territory Members|boolean| | | | |
|`ShouldUseSecondaryMembers`|Include Secondary Service Territory Members|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

