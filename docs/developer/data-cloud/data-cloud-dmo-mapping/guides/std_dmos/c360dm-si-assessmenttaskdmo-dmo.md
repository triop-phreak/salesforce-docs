---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1ec1a6f2bd006c94077b8e6522f12ef81b7cd962a5cd4e05a1d9c9aa1c61cf2
title: Assessment Task DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmenttaskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmenttaskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4091af1ddb2855a3407e90b83d3e4fa91894404bfeaf94ad1596a7dd53ce49ab
products:
  - Data 360
---
# Assessment Task DMO

## Object Properties

**Object API Name:** `ssot__AssessmentTask__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedItemToId** has a FOREIGNKEY relationship with the [Action Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.md) `Id` field.
- **WhoId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AssessmentTaskDefinitionId](#assessmenttaskdefinitionid)
- [AssessmentTaskType](#assessmenttasktype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDateTime](#completiondatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DueDateTime](#duedatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsMandatory](#ismandatory)
- [IsRecurring](#isrecurring)
- [KQ_Id](#kq_id)
- [KQ_RelatedItemToId](#kq_relateditemtoid)
- [KQ_WhoId](#kq_whoid)
- [Name](#name)
- [RecurrenceDayOfMonthNumber](#recurrencedayofmonthnumber)
- [RecurrenceDayOfWeekNumber](#recurrencedayofweeknumber)
- [RecurrenceEndDate](#recurrenceenddate)
- [RecurrenceInstanceNumber](#recurrenceinstancenumber)
- [RecurrenceMonthOfYearNumber](#recurrencemonthofyearnumber)
- [RecurrenceStartDate](#recurrencestartdate)
- [RelatedItemToId](#relateditemtoid)
- [RelatedToObject](#relatedtoobject)
- [ReminderDateTime](#reminderdatetime)
- [SequenceNumber](#sequencenumber)
- [StartDateTime](#startdatetime)
- [SubjectText](#subjecttext)
- [TaskAction](#taskaction)
- [TaskPriority](#taskpriority)
- [TaskRecurrenceTimeUOM](#taskrecurrencetimeuom)
- [TaskRecurrenceTimeZone](#taskrecurrencetimezone)
- [TaskRecurrenceType](#taskrecurrencetype)
- [TaskStatus](#taskstatus)
- [TaskType](#tasktype)
- [WhoId](#whoid)
- [WhoObject](#whoobject)

### AssessmentTaskDefinitionId

- **Field API Name:** `ssot__AssessmentTaskDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Reference data for types of assessment tasks such as Inventory Check, In-store Survey, and Promotion Check.

### AssessmentTaskType

- **Field API Name:** `ssot__AssessmentTaskType__c`
- **Data Type:** TEXT
- **Description:** Types of Assessment Tasks include: Inventory check, Planogram check, In-store Survey, Promotion check.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDateTime

- **Field API Name:** `ssot__CompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the Task was completed.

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
- **Description:** Description of an assessment task to be performed in a location.

### DueDateTime

- **Field API Name:** `ssot__DueDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the Task must be completed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentTask record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsMandatory

- **Field API Name:** `ssot__IsMandatory__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a task must be completed to complete a visit.

### IsRecurring

- **Field API Name:** `ssot__IsRecurring__c`
- **Data Type:** BOOLEAN
- **Description:** True if this task reoccurs, False if a one-time task.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedItemToId

- **Field API Name:** `KQ_RelatedItemToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedItemToId

### KQ_WhoId

- **Field API Name:** `KQ_WhoId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WhoId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of an Assessment Task.

### RecurrenceDayOfMonthNumber

- **Field API Name:** `ssot__RecurrenceDayOfMonthNumber__c`
- **Data Type:** DOUBLE
- **Description:** The day of the month on which the task repeats: 1 for the 1st day of the month.

### RecurrenceDayOfWeekNumber

- **Field API Name:** `ssot__RecurrenceDayOfWeekNumber__c`
- **Data Type:** DOUBLE
- **Description:** The day of the week on which the task repeats: 1 (Sunday), through 7 (Saturday).

### RecurrenceEndDate

- **Field API Name:** `ssot__RecurrenceEndDate__c`
- **Data Type:** DATEONLY
- **Description:** For recurring tasks, the date when recurrences end (date only).

### RecurrenceInstanceNumber

- **Field API Name:** `ssot__RecurrenceInstanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** 1 for the first recurrence, 2 for the second.

### RecurrenceMonthOfYearNumber

- **Field API Name:** `ssot__RecurrenceMonthOfYearNumber__c`
- **Data Type:** DOUBLE
- **Description:** The day of the week on which the task repeats: 1 (January), through 12 (December).

### RecurrenceStartDate

- **Field API Name:** `ssot__RecurrenceStartDate__c`
- **Data Type:** DATEONLY
- **Description:** For recurring tasks, the date upon which recurrences isgin (date only).

### RelatedItemToId

- **Field API Name:** `ssot__RelatedItemToId__c`
- **Data Type:** TEXT
- **Description:** The identifier of an object such as an account, opportunity, campaign, action plan or case for which a Task is defined.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** Reference to a related object associated with this record.

### ReminderDateTime

- **Field API Name:** `ssot__ReminderDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the next reminder to the task assignee must be issued.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence in which the tasks must be performed.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date time on which task needs to be started.

### SubjectText

- **Field API Name:** `ssot__SubjectText__c`
- **Data Type:** TEXT
- **Description:** A brief statement of the purpose of a Task.

### TaskAction

- **Field API Name:** `ssot__TaskAction__c`
- **Data Type:** TEXT
- **Description:** Common actions that are often required of a person assigned a task, for example: Call (make a call), Email (send an email), Meeting, and Task (do something).

### TaskPriority

- **Field API Name:** `ssot__TaskPriority__c`
- **Data Type:** TEXT
- **Description:** Values of Task Status include: Low, Medium and High.

### TaskRecurrenceTimeUOM

- **Field API Name:** `ssot__TaskRecurrenceTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The frequency with which a recurring task repeats, for example, weekly, monthly or quarterly.

### TaskRecurrenceTimeZone

- **Field API Name:** `ssot__TaskRecurrenceTimeZone__c`
- **Data Type:** TEXT
- **Description:** The time zone associated with a recurring task. For example, “UTC-8:00” for Pacific Standard Time.

### TaskRecurrenceType

- **Field API Name:** `ssot__TaskRecurrenceType__c`
- **Data Type:** TEXT
- **Description:** What triggers a recurring task to repeat.

### TaskStatus

- **Field API Name:** `ssot__TaskStatus__c`
- **Data Type:** TEXT
- **Description:** Values of Task Status include: Not Started, In Progress and Completed.

### TaskType

- **Field API Name:** `ssot__TaskType__c`
- **Data Type:** TEXT
- **Description:** Task types include: Assessment Task, Signature Task, Component Task, Workflow Task, Delivery Task.

### WhoId

- **Field API Name:** `WhoId__c`
- **Data Type:** TEXT
- **Description:** Refers to the person (Account) the task is related to. 'Who is this task about?'

### WhoObject

- **Field API Name:** `WhoObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object(Account) in WhoId.
