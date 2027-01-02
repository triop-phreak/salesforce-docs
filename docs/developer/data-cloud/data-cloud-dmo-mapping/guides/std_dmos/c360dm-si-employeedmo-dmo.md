---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dec846f71cfc0ff3c5e9c4afa0cd9a1201a8096825ff4fff1af4f49a5ebe3a0
title: Employee DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employeedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcfad23bf81ceb6eaa286d109e519d7c1059ed9e406871a44df8c2d194186cbe
products:
  - Data 360
---
# Employee DMO

## Object Properties

**Object API Name:** `ssot__Employee__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AlternateEmail](#alternateemail)
- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmployeeNumber](#employeenumber)
- [EmployeeStatus](#employeestatus)
- [EmployeeStatusBeginDateTime](#employeestatusbegindatetime)
- [EmployeeStatusEndDateTime](#employeestatusenddatetime)
- [EmployeeType](#employeetype)
- [EmploymentScheduleType](#employmentscheduletype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [Name](#name)

### AlternateEmail

- **Field API Name:** `ssot__AlternateEmail__c`
- **Data Type:** TEXT
- **Description:** The employee’s alternate email address.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The internal organization unit associated with the employee. Maximum size is 15 characters.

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

### EmployeeNumber

- **Field API Name:** `ssot__EmployeeNumber__c`
- **Data Type:** TEXT
- **Description:** Required. The employee's employment ID for the organization they were hired into. This field is unique within your organization.

### EmployeeStatus

- **Field API Name:** `ssot__EmployeeStatus__c`
- **Data Type:** TEXT
- **Description:** Required. The employee's current work status.

### EmployeeStatusBeginDateTime

- **Field API Name:** `ssot__EmployeeStatusBeginDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the employee’s current status.

### EmployeeStatusEndDateTime

- **Field API Name:** `ssot__EmployeeStatusEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The planned end date and time for the employee’s status.

### EmployeeType

- **Field API Name:** `ssot__EmployeeType__c`
- **Data Type:** TEXT
- **Description:** Required. The employee's full-time or part-time status. Possible values are: - Alumnus - Contractor - Permanent - Intern - Temporary  Maximum size is 36 characters.

### EmploymentScheduleType

- **Field API Name:** `ssot__EmploymentScheduleType__c`
- **Data Type:** TEXT
- **Description:** The employee's full-time or part-time status. Possible values are: - Full-Time - Part-Time Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Employee record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Individual record that this employee is assigned to.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A compound field ofEmployee.FirstName, Employee.MiddleName, andEmployee.LastName.
