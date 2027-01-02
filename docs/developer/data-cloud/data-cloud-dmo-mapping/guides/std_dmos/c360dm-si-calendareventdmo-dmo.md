---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 861c731987dec8dd03c8f7c45a2756834ae264fdcdada84443b031e060ecfc5f
title: Calendar Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-calendareventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-calendareventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab45b9ae4ee7a01832b38e299ea2b540f1052cb26231333be7f910eb2f076dd1
products:
  - Data 360
---
# Calendar Event DMO

## Object Properties

**Object API Name:** `ssot__CalendarEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [ActivityDate](#activitydate)
- [ActivityDateTime](#activitydatetime)
- [ActivityId](#activityid)
- [AssignedToId](#assignedtoid)
- [AttendeeListText](#attendeelisttext)
- [CalendarEventSubtype](#calendareventsubtype)
- [CalendarShowAs](#calendarshowas)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDate](#duedate)
- [DurationMinutesQuantity](#durationminutesquantity)
- [EndDate](#enddate)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAllDayEvent](#isalldayevent)
- [IsChild](#ischild)
- [IsException](#isexception)
- [IsGroupEvent](#isgroupevent)
- [IsPrivate](#isprivate)
- [IsRecurring](#isrecurring)
- [IsReminderSet](#isreminderset)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ServiceAppointmentId](#kq_serviceappointmentid)
- [LastModifiedDate](#lastmodifieddate)
- [LocationId](#locationid)
- [Name](#name)
- [OrchestratorIdentifier](#orchestratoridentifier)
- [OwnerId](#ownerid)
- [RecurrenceInstance](#recurrenceinstance)
- [RecurrenceInterval](#recurrenceinterval)
- [RecurrenceTimeZone](#recurrencetimezone)
- [RecurringEventFrequencyUOM](#recurringeventfrequencyuom)
- [RelatedAccountId](#relatedaccountid)
- [RelatedItemId](#relateditemid)
- [ReminderDateTime](#reminderdatetime)
- [ServiceAppointmentId](#serviceappointmentid)
- [StartDateTime](#startdatetime)
- [TopicText](#topictext)

### ActivityDate

- **Field API Name:** `ssot__ActivityDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the activity date in the YYYY-MM-DD format.

### ActivityDateTime

- **Field API Name:** `ssot__ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the activity date time.

### ActivityId

- **Field API Name:** `ssot__ActivityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedToId

- **Field API Name:** `ssot__AssignedToId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AttendeeListText

- **Field API Name:** `ssot__AttendeeListText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the attendee list text.

### CalendarEventSubtype

- **Field API Name:** `ssot__CalendarEventSubtype__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the calendar event subtype.

### CalendarShowAs

- **Field API Name:** `ssot__CalendarShowAs__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the calendar show as.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the due date in the YYYY-MM-DD format.

### DurationMinutesQuantity

- **Field API Name:** `ssot__DurationMinutesQuantity__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the duration minutes quantity.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAllDayEvent

- **Field API Name:** `ssot__IsAllDayEvent__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is all day event.

### IsChild

- **Field API Name:** `ssot__IsChild__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is child.

### IsException

- **Field API Name:** `ssot__IsException__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is exception.

### IsGroupEvent

- **Field API Name:** `ssot__IsGroupEvent__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is group event.

### IsPrivate

- **Field API Name:** `ssot__IsPrivate__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is private (true) or not (false).

### IsRecurring

- **Field API Name:** `ssot__IsRecurring__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is recurring (true) or not (false).

### IsReminderSet

- **Field API Name:** `ssot__IsReminderSet__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is reminder set.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ServiceAppointmentId

- **Field API Name:** `KQ_ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceAppointmentId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OrchestratorIdentifier

- **Field API Name:** `OrchestratorIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifies the Agent and session which scheduled the Event, by one of ActionCadenceStepTrackerId, MessagingSessionId, FlowElementRunId

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### RecurrenceInstance

- **Field API Name:** `ssot__RecurrenceInstance__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the recurrence instance.

### RecurrenceInterval

- **Field API Name:** `ssot__RecurrenceInterval__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the recurrence interval. Do not include currency symbols or commas.

### RecurrenceTimeZone

- **Field API Name:** `ssot__RecurrenceTimeZone__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the recurrence time zone.

### RecurringEventFrequencyUOM

- **Field API Name:** `ssot__RecurringEventFrequencyUOM__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the recurring event frequency uom.

### RelatedAccountId

- **Field API Name:** `ssot__RelatedAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedItemId

- **Field API Name:** `ssot__RelatedItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReminderDateTime

- **Field API Name:** `ssot__ReminderDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the reminder date time.

### ServiceAppointmentId

- **Field API Name:** `ssot__ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### TopicText

- **Field API Name:** `ssot__TopicText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the topic text.
