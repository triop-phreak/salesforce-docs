---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a318e9113dd14f8f7167ab975692b8f923bf5789af1b1a63ff4422660f87335
title: Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-event.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 134160739a57159080130d848d8684a55621b1cde412e874e791bafe318c9e4d
products:
  - Salesforce Platform
---

# Event

Represents an event in the calendar. In the user interface, event and task records are collectively referred to as activities.

For more information, see Event in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivityDate`|Due Date Only|date| | | | |
|`ActivityDateTime`|Due Date Time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DurationInMinutes`|Duration|int|8| | | |
|`EndDate`|End Date|date| | | | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EventSubtype`|Event Subtype|picklist| |40| | |
|`GroupEventType`|Group Event Type|picklist| |40| | |
|`Id`|Activity ID|id| |18| | |
|`IsAllDayEvent`|All-Day Event|boolean| | | | |
|`IsArchived`|Archived|boolean| | | | |
|`IsChild`|Is Child|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGroupEvent`|Is Group Event|boolean| | | | |
|`IsPrivate`|Private|boolean| | | | |
|`IsRecurrence`|Create Recurring Series of Events|boolean| | | | |
|`IsRecurrence2`|Repeat|boolean| | | | |
|`IsRecurrence2Exception`|Is Exception|boolean| | | | |
|`IsRecurrence2Exclusion`|Historical Event, Not Following Recurrence|boolean| | | | |
|`IsReminderSet`|Reminder Set|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Location`|Location|string| |255| | |
|`OwnerId`|Assigned To ID|reference| |18| | |
|`Recurrence2PatternStartDate`|Recurrence Pattern Start Date|datetime| | | | |
|`Recurrence2PatternText`|Recurrence Pattern|textarea| |512| | |
|`Recurrence2PatternTimeZone`|Recurrence Pattern Time Zone Reference|string| |255| | |
|`Recurrence2PatternVersion`|Pattern Version|picklist| |40| | |
|`RecurrenceActivityId`|Recurrence Activity ID|reference| |18| | |
|`RecurrenceDayOfMonth`|Recurrence Day of Month|int|9| | | |
|`RecurrenceDayOfWeekMask`|Recurrence Day of Week Mask|int|9| | | |
|`RecurrenceEndDateOnly`|Recurrence End|date| | | | |
|`RecurrenceInstance`|Recurrence Instance|picklist| |40| | |
|`RecurrenceInterval`|Recurrence Interval|int|9| | | |
|`RecurrenceMonthOfYear`|Recurrence Month of Year|picklist| |40| | |
|`RecurrenceStartDateTime`|Recurrence Start|datetime| | | | |
|`RecurrenceTimeZoneSidKey`|Recurrence Time Zone|picklist| |40| | |
|`RecurrenceType`|Recurrence Type|picklist| |40| | |
|`ReminderDateTime`|Reminder Date/Time|datetime| | | | |
|`ShowAs`|Show Time As|picklist| |40| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Subject`|Subject|combobox| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WhatId`|Related To ID|reference| |18| | |
|`WhoId`|Name ID|reference| |18| | |

## EventFeed

Feed tracking for Event.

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

