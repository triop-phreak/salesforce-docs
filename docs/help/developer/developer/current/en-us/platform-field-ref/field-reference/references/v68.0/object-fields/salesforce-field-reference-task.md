---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5deed38bf63d864525233f08f8927c651221a199384886298bfd390bbf3273e2
title: Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-task.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-task.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7417804fbcf20900ef2a2017d4df652087c944a653da894cb5ef9936e6b749c3
products:
  - Salesforce Platform
---

# Task

Represents a business activity such as making a phone call or other to-do items. In the user interface, Task and Event records are collectively referred to as activities.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Task](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) in the *Consumer Goods Cloud Developer Guide*, *Developer Guide*, *Event Management Guide*, *Loyalty Management Developer Guide*, *Object Reference for the Salesforce Platform*, and *Work.com Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActionCadenceStepTrackerId`|Cadence Step Tracker ID|reference| |18| | |
|`ActivityDate`|Due Date Only|date| | | | |
|`CallDisposition`|Call Result|string| |255| | |
|`CallDurationInSeconds`|Call Duration|int|8| | | |
|`CallObject`|Call Object Identifier|string| |255| | |
|`CallType`|Call Type|picklist| |40| | |
|`CompletedDateTime`|Completed Date/Time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Activity ID|id| |18| | |
|`IsArchived`|Archived|boolean| | | | |
|`IsClosed`|Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHighPriority`|High Priority|boolean| | | | |
|`IsRecurrence`|Create Recurring Series of Tasks|boolean| | | | |
|`IsReminderSet`|Reminder Set|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Assigned To ID|reference| |18| | |
|`Priority`|Priority|picklist| |20| | |
|`RecurrenceActivityId`|Recurrence Activity ID|reference| |18| | |
|`RecurrenceDayOfMonth`|Recurrence Day of Month|int|9| | | |
|`RecurrenceDayOfWeekMask`|Recurrence Day of Week Mask|int|9| | | |
|`RecurrenceEndDateOnly`|Recurrence End|date| | | | |
|`RecurrenceInstance`|Recurrence Instance|picklist| |40| | |
|`RecurrenceInterval`|Recurrence Interval|int|9| | | |
|`RecurrenceMonthOfYear`|Recurrence Month of Year|picklist| |40| | |
|`RecurrenceRegeneratedType`|Repeat This Task|picklist| |40| | |
|`RecurrenceStartDateOnly`|Recurrence Start|date| | | | |
|`RecurrenceTimeZoneSidKey`|Recurrence Time Zone|picklist| |40| | |
|`RecurrenceType`|Recurrence Type|picklist| |40| | |
|`ReminderDateTime`|Reminder Date/Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`Subject`|Subject|combobox| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskSubtype`|Task Subtype|picklist| |40| | |
|`WhatId`|Related To ID|reference| |18| | |
|`WhoId`|Name ID|reference| |18| | |

## TaskFeed

Feed tracking for Task.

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

