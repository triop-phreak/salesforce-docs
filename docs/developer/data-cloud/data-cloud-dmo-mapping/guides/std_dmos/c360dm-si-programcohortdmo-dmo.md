---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ea791b78e0c6a43f0b3b9c932c855742ff08d4179b35dae770dc7092f55e3a4
title: Program Cohort DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programcohortdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programcohortdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48d8b46f02a2e97fb2cddbeecfb00064ef54ade67f7599e120df144e1329cd8a
products:
  - Data 360
---
# Program Cohort DMO

## Object Properties

**Object API Name:** `ssot__ProgramCohort__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentMemberCount](#currentmembercount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProgramId](#kq_programid)
- [MaximumMemberCount](#maximummembercount)
- [Name](#name)
- [ProgramCohortStatus](#programcohortstatus)
- [ProgramId](#programid)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentMemberCount

- **Field API Name:** `ssot__CurrentMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of members that are actively participating in the cohort.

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
- **Description:** The end date of the program cohort.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProgramCohort record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### MaximumMemberCount

- **Field API Name:** `ssot__MaximumMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of members that can be active in a cohort.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the program cohort.

### ProgramCohortStatus

- **Field API Name:** `ssot__ProgramCohortStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the program cohort.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program associated with the cohort.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the program cohort.
