---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b051931b1ed4c05e7c4c98c10ed111c8557dc258993abc9bc7390409fa18535b
title: RecurrenceSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recurrenceschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recurrenceschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 646785fd96aa31957ea20166344d463c83c69655e1c1afc97c0fd1da21e41747
products:
  - Salesforce Platform
---

# RecurrenceSchedule

Represents the recurrence schedule for a benefit schedule. This object is available with Program Management in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecurrenceSchedule in the *Education Cloud Developer Guide*, *Program Management Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompletedScheduleCount`|Completed Schedule Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Recurrence Schedule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NextScheduleDateTime`|Next Schedule Date Time|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessName`|Process Name|picklist| |255| | |
|`ReferenceRecordId`|ReferenceRecord ID|reference| |18| | |
|`ScheduleDayValue`|Schedule Day Value|int|9| | | |
|`ScheduleFrequency`|Schedule Frequency|picklist| |255| | |
|`StartDate`|Start Date|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalRecurrencesCount`|Total Recurrences Count|int|9| | | |

## RecurrenceScheduleShare

Sharing for RecurrenceSchedule.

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

