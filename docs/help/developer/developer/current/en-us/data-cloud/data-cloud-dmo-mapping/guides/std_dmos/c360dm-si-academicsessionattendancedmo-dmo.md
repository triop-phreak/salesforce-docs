---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5ea0a633005f60707582f5b0ced6e396d5940796391ab49bf1b77ed1298123a
title: Academic Session Attendance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academicsessionattendancedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicsessionattendancedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e92447c5218d3898e9c11e302b24efa47ebefd7331abc80457accca363b27783
products:
  - Data 360
---
# Academic Session Attendance DMO

## Object Properties

**Object API Name:** `ssot__AcademicSessionAttendance__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AcademicSessionId** has a FOREIGNKEY relationship with the [Academic Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicsessiondmo-dmo.md) `Id` field.


## Fields

- [AcademicSessionId](#academicsessionid)
- [AttendanceDate](#attendancedate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comments](#comments)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExcusedAbsenceReason](#excusedabsencereason)
- [Id](#id)
- [InstructonType](#instructontype)
- [InternalOrganizationId](#internalorganizationid)
- [IsExcused](#isexcused)
- [KQ_AcademicSessionId](#kq_academicsessionid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Type](#type)

### AcademicSessionId

- **Field API Name:** `ssot__AcademicSessionId__c`
- **Data Type:** TEXT
- **Description:** The academic session when the absence occurred.

### AttendanceDate

- **Field API Name:** `ssot__AttendanceDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the person was absent.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comments

- **Field API Name:** `ssot__Comments__c`
- **Data Type:** TEXT
- **Description:** Comments about the attendance.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The student associated with the attendance.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExcusedAbsenceReason

- **Field API Name:** `ssot__ExcusedAbsenceReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the excused absence.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AcademicSessionAttendance record. Maximum size is 15 characters.

### InstructonType

- **Field API Name:** `ssot__InstructonType__c`
- **Data Type:** TEXT
- **Description:** The type of class. Valid values include physical and virtual.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExcused

- **Field API Name:** `ssot__IsExcused__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the absence was excused.

### KQ_AcademicSessionId

- **Field API Name:** `KQ_AcademicSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicSessionId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Academic Session Attendance.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of attendance. Possible values include present, absent, and tardy.
