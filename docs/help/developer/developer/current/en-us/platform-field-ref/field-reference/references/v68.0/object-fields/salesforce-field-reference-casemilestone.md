---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 230af88aeee5f0ba6f2031f688907125e5b02a041e55d8e61597643e8b1c1b16
title: CaseMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casemilestone.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casemilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad47b02ca3c12663fb56cda545a37ebdff05da506f650aeae272e5b1309d155a
products:
  - Salesforce Platform
---

# CaseMilestone

Represents a milestone (required step in a customer support process) on a Case. This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseMilestone](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casemilestone.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualElapsedTimeInDays`|Actual Elapsed Time (Days)|double| | |6|2|
|`ActualElapsedTimeInHrs`|Actual Elapsed Time (Hours)|double| | |6|2|
|`ActualElapsedTimeInMins`|Actual Elapsed Time (Mins)|int|9| | | |
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`CompletionDate`|Completion Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElapsedTimeInDays`|Elapsed Time (Days)|double| | |6|2|
|`ElapsedTimeInHrs`|Elapsed Time (Hours)|double| | |6|2|
|`ElapsedTimeInMins`|Elapsed Time (Mins)|int|9| | | |
|`Id`|Case Milestone ID|id| |18| | |
|`IsCompleted`|Completed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsViolated`|Violation|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MilestoneTypeId`|Milestone ID|reference| |18| | |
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

