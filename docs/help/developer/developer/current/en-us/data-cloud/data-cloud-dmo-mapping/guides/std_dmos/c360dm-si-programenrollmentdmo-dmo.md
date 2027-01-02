---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9d1a45579e3095e8d736a184ed1b2b694b75713160528028be9d35bb805ad56
title: Program Enrollment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programenrollmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd39c92ef2de1f95fdc10d5e7cb1ae498ae87dccac8a905e1491137d771fa14e
products:
  - Data 360
---
# Program Enrollment DMO

## Object Properties

**Object API Name:** `ssot__ProgramEnrollment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **CareProgramEnrolleeId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [ApplicationDate](#applicationdate)
- [CareProgramEnrolleeId](#careprogramenrolleeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentMonthDisbCount](#currentmonthdisbcount)
- [CurrentYearDisbCount](#currentyeardisbcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAnonymous](#isanonymous)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_CareProgramEnrolleeId](#kq_careprogramenrolleeid)
- [KQ_Id](#kq_id)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [PreviousMonthDisbCount](#previousmonthdisbcount)
- [PreviousYearDisbCount](#previousyeardisbcount)
- [ProgramEnrollmentStatus](#programenrollmentstatus)
- [ProgramId](#programid)
- [SessionAbsentCount](#sessionabsentcount)
- [SessionAttendanceRate](#sessionattendancerate)
- [SessionAttendedCount](#sessionattendedcount)
- [StartDate](#startdate)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the contact that's associated with an individual enrolled in the program.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the account that's associated with the organization enrolled in the program.

### ApplicationDate

- **Field API Name:** `ssot__ApplicationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the enrollee applied to the program.

### CareProgramEnrolleeId

- **Field API Name:** `ssot__CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** The care program enrollee associated with the program enrollment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentMonthDisbCount

- **Field API Name:** `ssot__CurrentMonthDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the benefit that's disbursed to the enrollee in the current month.

### CurrentYearDisbCount

- **Field API Name:** `ssot__CurrentYearDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the benefit that's disbursed to the enrollee in the current year.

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
- **Description:** The end date of the enrollment in the program.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProgramEnrollment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the enrollment for the participant in the program is active (true) or not (false).

### IsAnonymous

- **Field API Name:** `ssot__IsAnonymous__c`
- **Data Type:** TEXT
- **Description:** Whether the participant enrolled to the program anonymously (true) or not (false).

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CareProgramEnrolleeId

- **Field API Name:** `KQ_CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramEnrolleeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the program enrollment record.

### PreviousMonthDisbCount

- **Field API Name:** `ssot__PreviousMonthDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the benefit that's disbursed to the enrollee in the previous month.

### PreviousYearDisbCount

- **Field API Name:** `ssot__PreviousYearDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the benefit that's disbursed to the enrollee in the previous year.

### ProgramEnrollmentStatus

- **Field API Name:** `ssot__ProgramEnrollmentStatus__c`
- **Data Type:** TEXT
- **Description:** The enrollment status of the enrollee in the program.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the program that's associated with the enrollee.

### SessionAbsentCount

- **Field API Name:** `SessionAbsentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of session absents for this record.

### SessionAttendanceRate

- **Field API Name:** `SessionAttendanceRate__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the session attendance rate.

### SessionAttendedCount

- **Field API Name:** `SessionAttendedCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of session attendeds for this record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the enrollment in the program.
