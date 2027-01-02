---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2869b58d1ecbc0801008ae47dfd001ac0385df68bdbb4ba6deb14ed43d739b3
title: Program Enrollment Eligibility Criteria DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programenrollmenteligibilitycriteriadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmenteligibilitycriteriadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29f916bc592f96c8ab43ab799895e8dc2eafe03b2f3144acade5c55ed7fc1e95
products:
  - Data 360
---
# Program Enrollment Eligibility Criteria DMO

## Object Properties

**Object API Name:** `ssot__ProgramEnrollmentEligibilityCriteria__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **EnrollmentEligibilityCriteriaId** has a FOREIGNKEY relationship with the [Enrollment Eligibility Criteria DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-enrollmenteligibilitycriteriadmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentEligibilityCriteriaId](#enrollmenteligibilitycriteriaid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRequired](#isrequired)
- [KQ_EnrollmentEligibilityCriteriaId](#kq_enrollmenteligibilitycriteriaid)
- [KQ_Id](#kq_id)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [ProgramId](#programid)
- [Status](#status)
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

### EnrollmentEligibilityCriteriaId

- **Field API Name:** `ssot__EnrollmentEligibilityCriteriaId__c`
- **Data Type:** TEXT
- **Description:** The enrollment eligibility criteria associated with the program enrollment eligibility criteria.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProgramEnrollmentEligibilityCriteria record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether an enrollment eligibility criteria is mandatory(true) or optional(false).

### KQ_EnrollmentEligibilityCriteriaId

- **Field API Name:** `KQ_EnrollmentEligibilityCriteriaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnrollmentEligibilityCriteriaId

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
- **Description:** The name of the program enrollment eligibility criteria.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program associated with the program enrollment eligibility criteria.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the program enrollment eligibility criteria.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of enrollment eligibility criteria.
