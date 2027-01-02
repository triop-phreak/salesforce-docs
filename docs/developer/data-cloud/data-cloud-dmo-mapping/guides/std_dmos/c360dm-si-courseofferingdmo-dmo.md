---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811c7370f9923b9930a647d6db1b3896cae403c441693651e2620f46dba67f31
title: Course Offering DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31a2b0862024de321c7f350df6feccdd6254c3d3910c9dadd58cb80a44174b7c
products:
  - Data 360
---
# Course Offering DMO

## Object Properties

**Object API Name:** `ssot__CourseOffering__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicSessionId** has a FOREIGNKEY relationship with the [Academic Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicsessiondmo-dmo.md) `Id` field.
- **LearningCourseId** has a FOREIGNKEY relationship with the [Learning Course DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningcoursedmo-dmo.md) `Id` field.
- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **PrimaryFacultyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **AttendancePolicyId** has a FOREIGNKEY relationship with the [Attendance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancepolicydmo-dmo.md) `Id` field.


## Fields

- [AcademicSessionId](#academicsessionid)
- [AcademicTermId](#academictermid)
- [AdditionalLanguagePercent](#additionallanguagepercent)
- [AttendancePolicyId](#attendancepolicyid)
- [BusinessPeriodId](#businessperiodid)
- [CalendarPeriod](#calendarperiod)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [EnrolleeCount](#enrolleecount)
- [EnrollmentCapacityQuantity](#enrollmentcapacityquantity)
- [HasLimitedCapacity](#haslimitedcapacity)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AcademicSessionId](#kq_academicsessionid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_AttendancePolicyId](#kq_attendancepolicyid)
- [KQ_Id](#kq_id)
- [KQ_LearningCourseId](#kq_learningcourseid)
- [KQ_LocationId](#kq_locationid)
- [KQ_PrimaryFacultyId](#kq_primaryfacultyid)
- [LearningCourseId](#learningcourseid)
- [LocationId](#locationid)
- [Name](#name)
- [PrimaryFacultyId](#primaryfacultyid)
- [SectionNumber](#sectionnumber)
- [StartDate](#startdate)
- [WaitlistCapacityQuantity](#waitlistcapacityquantity)
- [WaitlistCount](#waitlistcount)

### AcademicSessionId

- **Field API Name:** `ssot__AcademicSessionId__c`
- **Data Type:** TEXT
- **Description:** The Academic Session associated with the Course Offering.

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** An academic term is a portion of an academic year, the time during which an educational institution holds classes. In most countries, the academic year begins in late summer or early autumn and ends during the following spring or summer.

### AdditionalLanguagePercent

- **Field API Name:** `AdditionalLanguagePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the course offering taught in a language other than the primary language.

### AttendancePolicyId

- **Field API Name:** `AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** The Attendance Policy associated with the Course Offering.

### BusinessPeriodId

- **Field API Name:** `ssot__BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** The Business Period associated with the Course Offering.

### CalendarPeriod

- **Field API Name:** `ssot__CalendarPeriod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the calendar period.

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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date of instruction.

### EnrolleeCount

- **Field API Name:** `ssot__EnrolleeCount__c`
- **Data Type:** DOUBLE
- **Description:** The current number of enrollees in the Course Offering.

### EnrollmentCapacityQuantity

- **Field API Name:** `ssot__EnrollmentCapacityQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of students that are allowed to enroll for the Course Offering.

### HasLimitedCapacity

- **Field API Name:** `ssot__HasLimitedCapacity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a capacity limit exists for the course offering in the registration timeline.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOffering record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the course offering is active (true) or not (false).

### KQ_AcademicSessionId

- **Field API Name:** `KQ_AcademicSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicSessionId

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_AttendancePolicyId

- **Field API Name:** `KQ_AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendancePolicyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningCourseId

- **Field API Name:** `KQ_LearningCourseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningCourseId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_PrimaryFacultyId

- **Field API Name:** `KQ_PrimaryFacultyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryFacultyId

### LearningCourseId

- **Field API Name:** `ssot__LearningCourseId__c`
- **Data Type:** TEXT
- **Description:** The Learning Course record associated with the Course Offering.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** A named classroom or other structure that has an address.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Course Offering.

### PrimaryFacultyId

- **Field API Name:** `ssot__PrimaryFacultyId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with the lead instructor of the Course Offering.

### SectionNumber

- **Field API Name:** `ssot__SectionNumber__c`
- **Data Type:** TEXT
- **Description:** Section ID or number is typically used when an educational institution offers multiple classes or sections of a Training Course in a single term.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The first date of instruction.

### WaitlistCapacityQuantity

- **Field API Name:** `ssot__WaitlistCapacityQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of students that can be waitlisted for the Course Offering.

### WaitlistCount

- **Field API Name:** `ssot__WaitlistCount__c`
- **Data Type:** DOUBLE
- **Description:** The current number of people on the waitlist for the Course Offering.
