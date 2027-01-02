---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8bcaab6cb01fd86183d5244e8e0c88bafae29eaa2ed5b21547915732f47935f
title: Program DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba187d8f4491b095361dc084551b289703c95b9a7fee42b69632e1a4d15a8296
products:
  - Data 360
---
# Program DMO

Represents a program entity, such as a loyalty, care, or benefit program.

## Object Properties

**Object API Name:** `ssot__Program__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.


## Fields

- [ActiveEnrolleeCount](#activeenrolleecount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentMonthDisbCount](#currentmonthdisbcount)
- [CurrentYearDisbCount](#currentyeardisbcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentProgramId](#kq_parentprogramid)
- [Name](#name)
- [ParentProgramId](#parentprogramid)
- [PreviousMonthDisbCount](#previousmonthdisbcount)
- [PreviousYearDisbCount](#previousyeardisbcount)
- [ProgramCode](#programcode)
- [ProgramStatus](#programstatus)
- [StartDate](#startdate)
- [Summary](#summary)
- [TotalEnrolleeCount](#totalenrolleecount)

### ActiveEnrolleeCount

- **Field API Name:** `ssot__ActiveEnrolleeCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of program enrollees in active status.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentMonthDisbCount

- **Field API Name:** `ssot__CurrentMonthDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of benefit that's disbursed in the current month.

### CurrentYearDisbCount

- **Field API Name:** `ssot__CurrentYearDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of benefit that's disbursed in the current year.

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
- **Description:** The date when the program ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Program record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentProgramId

- **Field API Name:** `KQ_ParentProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the program.

### ParentProgramId

- **Field API Name:** `ssot__ParentProgramId__c`
- **Data Type:** TEXT
- **Description:** The associated parent program.

### PreviousMonthDisbCount

- **Field API Name:** `ssot__PreviousMonthDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of benefit that's disbursed in the previous month.

### PreviousYearDisbCount

- **Field API Name:** `ssot__PreviousYearDisbCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of benefit that's disbursed in the previous year.

### ProgramCode

- **Field API Name:** `ProgramCode__c`
- **Data Type:** TEXT
- **Description:** A stable identifier for the program used as the join key for external procurement systems.

### ProgramStatus

- **Field API Name:** `ssot__ProgramStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the program.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the program begins.

### Summary

- **Field API Name:** `ssot__Summary__c`
- **Data Type:** TEXT
- **Description:** The summary of the program.

### TotalEnrolleeCount

- **Field API Name:** `ssot__TotalEnrolleeCount__c`
- **Data Type:** DOUBLE
- **Description:** The total enrollee count in the program.
