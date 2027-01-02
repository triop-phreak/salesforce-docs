---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f418c488a05a12950e9b9c9d8e73dd106200e22b212719ceda3a28683415daf9
title: Course Offering Schedule Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingscheduletmpldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingscheduletmpldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e307ada1df82625caaa347463acf26cef4a472b7f8d97549dabb448e25539bad
products:
  - Data 360
---
# Course Offering Schedule Template DMO

## Object Properties

**Object API Name:** `ssot__CourseOfferingScheduleTmpl__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [EndTime](#endtime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsOfferedOnFriday](#isofferedonfriday)
- [IsOfferedOnMonday](#isofferedonmonday)
- [IsOfferedOnSaturday](#isofferedonsaturday)
- [IsOfferedOnSunday](#isofferedonsunday)
- [IsOfferedOnThursday](#isofferedonthursday)
- [IsOfferedOnTuesday](#isofferedontuesday)
- [IsOfferedOnWednesday](#isofferedonwednesday)
- [KQ_Id](#kq_id)
- [Name](#name)
- [RecurrencePattern](#recurrencepattern)
- [StartDate](#startdate)
- [StartTime](#starttime)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** The description of the Course Offering Schedule Template.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the course offering schedule.

### EndTime

- **Field API Name:** `ssot__EndTime__c`
- **Data Type:** DATETIME
- **Description:** The time of day the Course Offering ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOfferingScheduleTmpl record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsOfferedOnFriday

- **Field API Name:** `ssot__IsOfferedOnFriday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### IsOfferedOnMonday

- **Field API Name:** `ssot__IsOfferedOnMonday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### IsOfferedOnSaturday

- **Field API Name:** `ssot__IsOfferedOnSaturday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### IsOfferedOnSunday

- **Field API Name:** `ssot__IsOfferedOnSunday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### IsOfferedOnThursday

- **Field API Name:** `ssot__IsOfferedOnThursday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### IsOfferedOnTuesday

- **Field API Name:** `ssot__IsOfferedOnTuesday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### IsOfferedOnWednesday

- **Field API Name:** `ssot__IsOfferedOnWednesday__c`
- **Data Type:** BOOLEAN
- **Description:** Select to indicate this Course Offering occurs on this day. You can select multiple days.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Schedule Template.

### RecurrencePattern

- **Field API Name:** `ssot__RecurrencePattern__c`
- **Data Type:** TEXT
- **Description:** The RRULE that describes the recurrence pattern for the course offering schedule.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the course offering schedule, which is required when there is a recurrence pattern.

### StartTime

- **Field API Name:** `ssot__StartTime__c`
- **Data Type:** DATETIME
- **Description:** The time of day the Course Offering starts.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of course offering schedule, such as class, lab, or exam.
