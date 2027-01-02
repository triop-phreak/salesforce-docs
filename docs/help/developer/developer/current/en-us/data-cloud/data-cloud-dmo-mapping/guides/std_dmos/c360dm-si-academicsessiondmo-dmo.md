---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b25929b3378ff6f6a0688d78e4846b244f80c9637815f12fbe0f685f97fa8212
title: Academic Session DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academicsessiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicsessiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d31e047c373d2a52e5927458b0622c0ca05c139c594a2034e2931e83f591e03f
products:
  - Data 360
---
# Academic Session DMO

## Object Properties

**Object API Name:** `ssot__AcademicSession__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.


## Fields

- [AcademicSessionSeason](#academicsessionseason)
- [AcademicSessionType](#academicsessiontype)
- [AcademicTermId](#academictermid)
- [AddDropDeadlineDateTime](#adddropdeadlinedatetime)
- [AuditDueDateTime](#auditduedatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClassEndDateTime](#classenddatetime)
- [ClassStartDateTime](#classstartdatetime)
- [CourseWithdrawDeadlineDateTime](#coursewithdrawdeadlinedatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExamEndDateTime](#examenddatetime)
- [ExamStartDateTime](#examstartdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ResultAvailabilityDateTime](#resultavailabilitydatetime)
- [ResultDueDateTime](#resultduedatetime)

### AcademicSessionSeason

- **Field API Name:** `ssot__AcademicSessionSeason__c`
- **Data Type:** TEXT
- **Description:** The season related to the Academic Session.

### AcademicSessionType

- **Field API Name:** `ssot__AcademicSessionType__c`
- **Data Type:** TEXT
- **Description:** The type of Academic Session.

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term Associated with the Academic Session.

### AddDropDeadlineDateTime

- **Field API Name:** `ssot__AddDropDeadlineDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date when a student can add or drop a course without a record of registration on their academic period.

### AuditDueDateTime

- **Field API Name:** `ssot__AuditDueDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date for a student to audit a course without seeking a grade or credit.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClassEndDateTime

- **Field API Name:** `ssot__ClassEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when classes end for the Academic Session.

### ClassStartDateTime

- **Field API Name:** `ssot__ClassStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when classes start for the Academic Session.

### CourseWithdrawDeadlineDateTime

- **Field API Name:** `ssot__CourseWithdrawDeadlineDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when withdrawal from a course is recorded on the student academic record.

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
- **Description:** The description of the Academic Session.

### ExamEndDateTime

- **Field API Name:** `ssot__ExamEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when exams for the Academic Session end.

### ExamStartDateTime

- **Field API Name:** `ssot__ExamStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when exams for the Academic Session start.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AcademicSession record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Academic Session is active (true) or not (false).

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Academic Session.

### ResultAvailabilityDateTime

- **Field API Name:** `ssot__ResultAvailabilityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the result of the course offering is announced.

### ResultDueDateTime

- **Field API Name:** `ssot__ResultDueDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date to submit the result of a course offering, such as grades.
