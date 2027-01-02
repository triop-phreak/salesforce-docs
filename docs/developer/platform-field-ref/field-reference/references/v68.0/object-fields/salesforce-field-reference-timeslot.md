---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b439ebdf8a0169ba32a810c466f8093c506e59cfa3eeaa0e90cab84dd9c42b3a
title: TimeSlot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-timeslot.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-timeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd8e24857e637bb3f06e77b8ed42022c48c16b0082d077bf7551812ad37f80be
products:
  - Salesforce Platform
---

# TimeSlot

Represents a period of time on a specified day of the week during which work can be performed in Field Service, Salesforce Scheduler, or Workforce Engagement. Operating hours consist of one or more time slots. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TimeSlot](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timeslot.htm) in the *Automotive Cloud Developer Guide*, *Field Service Developer Guide*, *Object Reference for the Salesforce Platform*, *Public Sector Developer Guide*, and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataPyTag__c`|DataPyTag|double| | |4|1|
|`DayOfWeek`|Day of Week|picklist| |255| | |
|`EndTime`|End Time|time| | | | |
|`Id`|Time Slot ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxAppointments`|Maximum Appointments|int|9| | | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`RecordsetFilterCriteriaId`|Recordset Filter Criteria ID|reference| |18| | |
|`StartTime`|Start Time|time| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeSlotNumber`|Name|string| |255| | |
|`Type`|Type|picklist| |255| | |
|`WorkTypeGroupId`|Work Type Group ID|reference| |18| | |

## TimeSlotHistory

Represents the history of changes made to tracked fields on a time slot. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TimeSlotHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timeslothistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Time Slot History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`TimeSlotId`|Time Slot ID|reference| |18| | |

