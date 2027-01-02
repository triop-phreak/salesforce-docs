---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc2d481c5f5c15037dbb005dd67d70d367dc44b23613496ee723ed6dfd3f7cf0
title: Program Cohort Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programcohortmemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programcohortmemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 147b759906ae7c03092dd8dd20bba2bd1d087892cd3bcedc51dd27b0f6f3d9a8
products:
  - Data 360
---
# Program Cohort Member DMO

## Object Properties

**Object API Name:** `ssot__ProgramCohortMember__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramEnrollmentId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **ProgramCohortId** has a FOREIGNKEY relationship with the [Program Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programcohortdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRemovedFromCohort](#isremovedfromcohort)
- [KQ_Id](#kq_id)
- [KQ_ProgramCohortId](#kq_programcohortid)
- [KQ_ProgramEnrollmentId](#kq_programenrollmentid)
- [ProgramCohortId](#programcohortid)
- [ProgramEnrollee](#programenrollee)
- [ProgramEnrollmentId](#programenrollmentid)
- [ProgramEnrollmentStatus](#programenrollmentstatus)
- [RemovalDate](#removaldate)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProgramCohortMember record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRemovedFromCohort

- **Field API Name:** `ssot__IsRemovedFromCohort__c`
- **Data Type:** TEXT
- **Description:** Whether the program cohort member was removed from the cohort.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramCohortId

- **Field API Name:** `KQ_ProgramCohortId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramCohortId

### KQ_ProgramEnrollmentId

- **Field API Name:** `KQ_ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramEnrollmentId

### ProgramCohortId

- **Field API Name:** `ssot__ProgramCohortId__c`
- **Data Type:** TEXT
- **Description:** The program cohort associated with the program cohort member.

### ProgramEnrollee

- **Field API Name:** `ssot__ProgramEnrollee__c`
- **Data Type:** TEXT
- **Description:** The account or contact enrolled in the program.

### ProgramEnrollmentId

- **Field API Name:** `ssot__ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The program enrollment associated with the program cohort member.

### ProgramEnrollmentStatus

- **Field API Name:** `ssot__ProgramEnrollmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the program enrollment assocated with this cohort member.

### RemovalDate

- **Field API Name:** `ssot__RemovalDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the program cohort member was removed from the cohort.
