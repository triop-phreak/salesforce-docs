---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a80292d85d258029947fc10a98c97fb1fba2c42f546bb5699bfeff9202b51e0f
title: Task DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2aa71f81ea0d9eb59472c189f55e40cff293f89cedd670965cbb45b5418311f
products:
  - Data 360
---
# Task DMO

## Object Properties

**Object API Name:** `ssot__Task__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssignedToId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RelatedItemToId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedItemToId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **RelatedItemToId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RelatedItemToId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **RelatedToItemAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **WhoId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **WhoId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.


## Fields

- [ActivityId](#activityid)
- [AssignedToCalendarEventId](#assignedtocalendareventid)
- [AssignedToId](#assignedtoid)
- [AssignedToObject](#assignedtoobject)
- [AssignedToUser](#assignedtouser)
- [BusinessUnitId](#businessunitid)
- [CallDurationInSeconds](#calldurationinseconds)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDateTime](#completiondatetime)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DueDate](#duedate)
- [DueDateTime](#duedatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsArchived](#isarchived)
- [IsClosed](#isclosed)
- [IsMandatory](#ismandatory)
- [IsRecurring](#isrecurring)
- [IsReminderSet](#isreminderset)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [NoteText](#notetext)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [RecurrenceDayOfMonthNumber](#recurrencedayofmonthnumber)
- [RecurrenceDayOfWeekNumber](#recurrencedayofweeknumber)
- [RecurrenceEndDate](#recurrenceenddate)
- [RecurrenceInstanceNumber](#recurrenceinstancenumber)
- [RecurrenceMonthOfYearNumber](#recurrencemonthofyearnumber)
- [RecurrenceStartDate](#recurrencestartdate)
- [RelatedItemId](#relateditemid)
- [RelatedItemObject](#relateditemobject)
- [RelatedItemToId](#relateditemtoid)
- [RelatedToItemAccountId](#relatedtoitemaccountid)
- [RelatedToItemAssetId](#relatedtoitemassetid)
- [RelatedToObject](#relatedtoobject)
- [ReminderDateTime](#reminderdatetime)
- [SequenceNumber](#sequencenumber)
- [StartDateTime](#startdatetime)
- [SubjectText](#subjecttext)
- [TaskAction](#taskaction)
- [TaskCallDisposition](#taskcalldisposition)
- [TaskCallType](#taskcalltype)
- [TaskPriority](#taskpriority)
- [TaskRecurrenceTimeUOM](#taskrecurrencetimeuom)
- [TaskRecurrenceTimeZone](#taskrecurrencetimezone)
- [TaskRecurrenceType](#taskrecurrencetype)
- [TaskStatus](#taskstatus)
- [TaskSubtype](#tasksubtype)
- [TaskType](#tasktype)
- [WhoId](#whoid)
- [WhoObject](#whoobject)
- [WorkTaskId](#worktaskid)

### ActivityId

- **Field API Name:** `ssot__ActivityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedToCalendarEventId

- **Field API Name:** `ssot__AssignedToCalendarEventId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedToId

- **Field API Name:** `ssot__AssignedToId__c`
- **Data Type:** TEXT
- **Description:** ID of the User or Group who owns the record. Label isAssigned To ID. This field accepts Groups of type Queue only. In the user interface, Group IDs correspond with the queue’s list view names. This is a polymorphic relationship field. Maximum size is 15 characters.

### AssignedToObject

- **Field API Name:** `ssot__AssignedToObject__c`
- **Data Type:** TEXT
- **Description:** The domain object name of the WorkTask.AssignedToId record, for example User, Group or CalendarEvent.

### AssignedToUser

- **Field API Name:** `ssot__AssignedToUser__c`
- **Data Type:** TEXT
- **Description:** The User to whom the WorkTask was assigned to complete.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which work task record belongs.

### CallDurationInSeconds

- **Field API Name:** `ssot__CallDurationInSeconds__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the call duration in seconds. Do not include currency symbols or commas.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDateTime

- **Field API Name:** `ssot__CompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the Task was completed.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Contains a text description of the task. The text provided in the Description field shows in the Comments field on the task record detail page.

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** When the Task must be completed (date only, no time data).

### DueDateTime

- **Field API Name:** `ssot__DueDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the Task must be completed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Task record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsArchived

- **Field API Name:** `ssot__IsArchived__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is archived (true) or not (false).

### IsClosed

- **Field API Name:** `ssot__IsClosed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is closed (true) or not (false).

### IsMandatory

- **Field API Name:** `ssot__IsMandatory__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a task must be completed to complete a visit.

### IsRecurring

- **Field API Name:** `ssot__IsRecurring__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the task is scheduled to repeat itself (true) or only occurs once (false). The default value of this field isfalse. This field is read-only on update, but not on create. If this field value istrue, thenRecurrenceStartDateOnly, RecurrenceEndDateOnly, RecurrenceType, and any recurrence fields associated with the given recurrence type must be populated.

### IsReminderSet

- **Field API Name:** `ssot__IsReminderSet__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is reminder set (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Task.

### NoteText

- **Field API Name:** `ssot__NoteText__c`
- **Data Type:** TEXT
- **Description:** The note taken during task.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `ssot__OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### RecurrenceDayOfMonthNumber

- **Field API Name:** `ssot__RecurrenceDayOfMonthNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the recurrence day of month number. Do not include currency symbols or commas.

### RecurrenceDayOfWeekNumber

- **Field API Name:** `ssot__RecurrenceDayOfWeekNumber__c`
- **Data Type:** DOUBLE
- **Description:** The day or days of the week on which the task repeats. This field contains a bitmask. Possible values are: - Sunday = 1 - Monday = 2 - Tuesday = 4 - Wednesday = 8 - Thursday = 16 - Friday = 32 - Saturday = 64 Multiple days are represented as the sum of their numerical values. For example, Tuesday and Thursday = 4 + 16 = 20.

### RecurrenceEndDate

- **Field API Name:** `ssot__RecurrenceEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date on which the task repeats. This field has a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone. The timestamp is not relevant; do not attempt to alter it to accommodate time zone differences.

### RecurrenceInstanceNumber

- **Field API Name:** `ssot__RecurrenceInstanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The frequency of the recurring task. Possible values are: - First—1st - Fourth—4th - Last—last - Second—2nd - Third—3rd

### RecurrenceMonthOfYearNumber

- **Field API Name:** `ssot__RecurrenceMonthOfYearNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the recurrence month of year number. Do not include currency symbols or commas.

### RecurrenceStartDate

- **Field API Name:** `ssot__RecurrenceStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the recurring task begins. Must be a date and time before RecurrenceEndDateOnly.

### RelatedItemId

- **Field API Name:** `ssot__RelatedItemId__c`
- **Data Type:** TEXT
- **Description:** The identifier of an object such as an account, opportunity, campaign, or case for which a Task can be defined.

### RelatedItemObject

- **Field API Name:** `ssot__RelatedItemObject__c`
- **Data Type:** TEXT
- **Description:** The domain object name of the Task record, for example Account, Opportunity, Campaign or Case.

### RelatedItemToId

- **Field API Name:** `ssot__RelatedItemToId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedToItemAccountId

- **Field API Name:** `ssot__RelatedToItemAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related Account. TheAccountIdis determined as follows. If the value of WhatId is any of these objects, Salesforce uses that object's AccountId: - Account - Opportunity - Contract - Custom object that is a child of Account If the value of the WhatIdfield is any other object, and the value of the WhoId field is a Contact object, then Salesforce uses that contact’s AccountId. If your organization uses Shared Activities, then Salesforce uses the AccountId of the primary contact. Otherwise, Salesforce sets the value of the AccountId field to null. This is a One to One (1:1) relationship field. Work Tasks is the relationship name and Account is the referenced object. Maximum size is 15 characters.

### RelatedToItemAssetId

- **Field API Name:** `ssot__RelatedToItemAssetId__c`
- **Data Type:** TEXT
- **Description:** The Asset associated with the work task.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** Reference to a related object associated with this record.

### ReminderDateTime

- **Field API Name:** `ssot__ReminderDateTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the reminder is scheduled to fire, ifIsReminderSetis set totrue. IfIsReminderSetis set tofalse, then the user may have deselected the reminder checkbox in the Salesforce user interface, or the reminder has already fired at the time indicated by the value.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence in which the tasks must be performed.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Represents the due date of the task.This field has a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone. The timestamp is not relevant; do not attempt to alter it to accommodate time zone differences. Label is Due Date. This field can’t be set or updated for a recurring task (IsRecurrence is true).

### SubjectText

- **Field API Name:** `ssot__SubjectText__c`
- **Data Type:** TEXT
- **Description:** The subject line of the task, such as Call or Send Quote. Maximum size is 255 characters.

### TaskAction

- **Field API Name:** `ssot__TaskAction__c`
- **Data Type:** TEXT
- **Description:** Provides standard subtypes to facilitate creating and searching for specific task subtypes. This field can't be updated. Possible TaskSubtype values are: - Task - Email - LinkedIn - ListEmail - Cadence - Call The Cadence subtype is an internal value used by Sales Engagement, and can’t be set manually.

### TaskCallDisposition

- **Field API Name:** `ssot__TaskCallDisposition__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the task call disposition.

### TaskCallType

- **Field API Name:** `ssot__TaskCallType__c`
- **Data Type:** TEXT
- **Description:** The type of call being answered. Possible values are: - Inbound - Internal - Outbound When working with PushTopic, the CallType values display as 1 for Inbound, 0 for Internal, and 2 for Outbound. Maximum size is 36 characters.

### TaskPriority

- **Field API Name:** `ssot__TaskPriority__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates the importance or urgency of a task, such as high or low. The default value of this field is Normal.

### TaskRecurrenceTimeUOM

- **Field API Name:** `ssot__TaskRecurrenceTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The interval between recurring tasks.

### TaskRecurrenceTimeZone

- **Field API Name:** `ssot__TaskRecurrenceTimeZone__c`
- **Data Type:** TEXT
- **Description:** The time zone associated with the recurring task. For example, UTC-8:00 for Pacific Standard Time.

### TaskRecurrenceType

- **Field API Name:** `ssot__TaskRecurrenceType__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates how often the task repeats. For example, daily, weekly, or every nth month (where “nth” is defined in RecurrenceInstance). Maximum size is 36 characters.

### TaskStatus

- **Field API Name:** `ssot__TaskStatus__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates the status of the task. The default value of this field is Not Started. Each predefinedStatusfield implies a value for the IsClosed flag. To obtain picklist values, query the TaskStatus object. Possible values are: - Completed - Deferred - In Progress - Not Started - Waiting on someone else This field can’t be updated for recurring tasks (IsRecurrence is true). Maximum size is 36 characters.

### TaskSubtype

- **Field API Name:** `ssot__TaskSubtype__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the task subtype.

### TaskType

- **Field API Name:** `ssot__TaskType__c`
- **Data Type:** TEXT
- **Description:** Required. The type of task, such as a Call or Meeting. Maximum size is 36 characters.

### WhoId

- **Field API Name:** `ssot__WhoId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WhoObject

- **Field API Name:** `ssot__WhoObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the who object.

### WorkTaskId

- **Field API Name:** `ssot__WorkTaskId__c`
- **Data Type:** TEXT
- **Description:** Represents a business activity such as making a phone call or other to-do items. In the user interface, Task and Event records are collectively referred to as activities.
