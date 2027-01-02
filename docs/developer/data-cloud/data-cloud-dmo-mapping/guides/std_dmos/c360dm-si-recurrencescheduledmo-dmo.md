---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e9712b696014347815bdfe9da66ec50bedd8c94c304acb965f3f45a83d9a93a
title: Recurrence Schedule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recurrencescheduledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recurrencescheduledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ddc4a7d6c620e75bfedf13e833f5cfed36c059f1d2f87b123c4fe7e4547190d
products:
  - Data 360
---
# Recurrence Schedule DMO

## Object Properties

**Object API Name:** `ssot__RecurrenceSchedule__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Benefit Schedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitscheduledmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Action Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletedScheduleCount](#completedschedulecount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceRecordId](#kq_referencerecordid)
- [Name](#name)
- [NextScheduleDateTime](#nextscheduledatetime)
- [ProcessName](#processname)
- [ReferenceRecordId](#referencerecordid)
- [ReferenceRecordObject](#referencerecordobject)
- [ScheduleDayValueNumber](#scheduledayvaluenumber)
- [ScheduleFrequency](#schedulefrequency)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [TotalRecurrencesCount](#totalrecurrencescount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletedScheduleCount

- **Field API Name:** `ssot__CompletedScheduleCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of completed schedules.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the recurrence schedule ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RecurrenceSchedule record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceRecordId

- **Field API Name:** `KQ_ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Recurrence Schedule.

### NextScheduleDateTime

- **Field API Name:** `ssot__NextScheduleDateTime__c`
- **Data Type:** DATETIME
- **Description:** The next time the schedule is set to run.

### ProcessName

- **Field API Name:** `ssot__ProcessName__c`
- **Data Type:** TEXT
- **Description:** The process name of the recurrence schedule.

### ReferenceRecordId

- **Field API Name:** `ssot__ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The record referenced by the recurrence schedule.

### ReferenceRecordObject

- **Field API Name:** `ssot__ReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object of the record referenced by the recurrence schedule.

### ScheduleDayValueNumber

- **Field API Name:** `ssot__ScheduleDayValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The day value of scheduling the recurrence schedule.

### ScheduleFrequency

- **Field API Name:** `ssot__ScheduleFrequency__c`
- **Data Type:** TEXT
- **Description:** The frequency of the recurrence schedule.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the recurrence schedule starts.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the recurrence schedule.

### TotalRecurrencesCount

- **Field API Name:** `ssot__TotalRecurrencesCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of recurrences.
