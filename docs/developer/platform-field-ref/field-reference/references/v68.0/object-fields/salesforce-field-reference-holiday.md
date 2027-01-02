---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d194fd7de642268ce30e83dc2ec4beb52fa2bf8f022e0c0ec0da6c4bdff7a7c
title: Holiday
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-holiday.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-holiday.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f5e5128a6a74488f1e61b519f48bac5c0539d6afb401104046b6bdf4d15351b
products:
  - Salesforce Platform
---

# Holiday

Represents a period of time during which your customer support team is unavailable. Business hours and escalation rules associated with business hours are suspended during any holidays with which they are affiliated.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Holiday](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_holiday.htm) in the *Automotive Cloud Developer Guide*, *Object Reference for the Salesforce Platform*, and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDate`|Holiday Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |100| | |
|`EndTimeInMinutes`|End Time In Minutes From Midnight|int|9| | | |
|`Id`|Holiday ID|id| |18| | |
|`IsAllDay`|All Day|boolean| | | | |
|`IsRecurrence`|Recurring Holiday|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Holiday Name|string| |80| | |
|`NextOccurrenceDate`|Next Occurrence Date|date| | | | |
|`RecurrenceDayOfMonth`|Recurrence Day of Month|int|9| | | |
|`RecurrenceDayOfWeekMask`|Recurrence Day of Week Mask|int|9| | | |
|`RecurrenceEndDateOnly`|Recurrence End|date| | | | |
|`RecurrenceInstance`|Recurrence Instance|picklist| |40| | |
|`RecurrenceInterval`|Recurrence Interval|int|9| | | |
|`RecurrenceMonthOfYear`|Recurrence Month of Year|picklist| |40| | |
|`RecurrenceStartDate`|Recurrence Start|date| | | | |
|`RecurrenceType`|Recurrence Type|picklist| |40| | |
|`StartTimeInMinutes`|Start Time In Minutes From Midnight|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

