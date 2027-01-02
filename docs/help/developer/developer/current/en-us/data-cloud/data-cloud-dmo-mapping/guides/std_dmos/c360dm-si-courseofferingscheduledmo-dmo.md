---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5487e954944da810c93375d18e638f9f60efd4b125610a62cfa90aa796e98c3f
title: Course Offering Schedule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingscheduledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingscheduledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f3ed6fca6e98f1b131df7c9e411a519cf7d8e084067f9cdc9c3e7bcf95d022b
products:
  - Data 360
---
# Course Offering Schedule DMO

## Object Properties

**Object API Name:** `ssot__CourseOfferingSchedule__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CourseOfferingScheduleTmplId** has a FOREIGNKEY relationship with the [Course Offering Schedule Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingscheduletmpldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseOfferingId](#courseofferingid)
- [CourseOfferingScheduleTmplId](#courseofferingscheduletmplid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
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
- [KQ_CourseOfferingScheduleTmplId](#kq_courseofferingscheduletmplid)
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

### CourseOfferingId

- **Field API Name:** `ssot__CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The Course Offering that's associated with the Course Offering Schedule.

### CourseOfferingScheduleTmplId

- **Field API Name:** `ssot__CourseOfferingScheduleTmplId__c`
- **Data Type:** TEXT
- **Description:** The Course Offering Schedule Template associated with the Course Offering Schedule.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DescriptionText

- **Field API Name:** `ssot__DescriptionText__c`
- **Data Type:** TEXT
- **Description:** The description of the Course Offering Schedule.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the course offering schedule.

### EndTime

- **Field API Name:** `ssot__EndTime__c`
- **Data Type:** DATETIME
- **Description:** The time of day the course ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOfferingSchedule record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsOfferedOnFriday

- **Field API Name:** `ssot__IsOfferedOnFriday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Friday.

### IsOfferedOnMonday

- **Field API Name:** `ssot__IsOfferedOnMonday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Monday.

### IsOfferedOnSaturday

- **Field API Name:** `ssot__IsOfferedOnSaturday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Saturday.

### IsOfferedOnSunday

- **Field API Name:** `ssot__IsOfferedOnSunday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Sunday.

### IsOfferedOnThursday

- **Field API Name:** `ssot__IsOfferedOnThursday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Thursday.

### IsOfferedOnTuesday

- **Field API Name:** `ssot__IsOfferedOnTuesday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Tuesday.

### IsOfferedOnWednesday

- **Field API Name:** `ssot__IsOfferedOnWednesday__c`
- **Data Type:** BOOLEAN
- **Description:** True if the course meets on Wednesday.

### KQ_CourseOfferingScheduleTmplId

- **Field API Name:** `KQ_CourseOfferingScheduleTmplId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingScheduleTmplId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Course Offering Schedule.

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
- **Description:** The time of day the course begins.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of course offering schedule, such as class, lab, or exam.
