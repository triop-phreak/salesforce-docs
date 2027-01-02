---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b062273c367d4f0609a326a7d4e2a57819b940bbaa43a8612da34c0c6fb17bbe
title: Employee Demographic Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employeedemographicsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedemographicsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b825dbc3704830ce6fe4540965a7dee7669c217c99b667d5b9a55ab88dcd053
products:
  - Data 360
---
# Employee Demographic Summary DMO

## Object Properties

**Object API Name:** `ssot__EmployeeDemographicSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WorkTypeId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [AgeGroup](#agegroup)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryCd](#countrycd)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [EmployeeCount](#employeecount)
- [EmploymentType](#employmenttype)
- [Gender](#gender)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [KQ_WorkTypeId](#kq_worktypeid)
- [MonthCd](#monthcd)
- [Name](#name)
- [Percentage](#percentage)
- [Region](#region)
- [ReportType](#reporttype)
- [SubsidiaryAccountId](#subsidiaryaccountid)
- [WorkTypeId](#worktypeid)

### AgeGroup

- **Field API Name:** `ssot__AgeGroup__c`
- **Data Type:** TEXT
- **Description:** The age group of an employee.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryCd

- **Field API Name:** `CountryCd__c`
- **Data Type:** TEXT
- **Description:** The country where this asset is located. Possible values are:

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
- **Description:** The description of the employee statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the employee statistics are generated.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of employees based on a combination of employment type, work type, gender, age group, and region.

### EmploymentType

- **Field API Name:** `ssot__EmploymentType__c`
- **Data Type:** TEXT
- **Description:** The type of employment.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** The gender of an employee.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the Employee Demographic Summary.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DisclsReportingPeriodId

- **Field API Name:** `KQ_DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclsReportingPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### KQ_WorkTypeId

- **Field API Name:** `KQ_WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkTypeId

### MonthCd

- **Field API Name:** `MonthCd__c`
- **Data Type:** TEXT
- **Description:** The month in which this data gap is recorded. Possible values are:

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### Percentage

- **Field API Name:** `ssot__Percentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of employees based on a combination of employment type, work type, gender, age group, and region.

### Region

- **Field API Name:** `ssot__Region__c`
- **Data Type:** TEXT
- **Description:** The region of an employee.

### ReportType

- **Field API Name:** `ssot__ReportType__c`
- **Data Type:** TEXT
- **Description:** The type of report that uses the employee statistics.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.

### WorkTypeId

- **Field API Name:** `ssot__WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of work done by the employee.
