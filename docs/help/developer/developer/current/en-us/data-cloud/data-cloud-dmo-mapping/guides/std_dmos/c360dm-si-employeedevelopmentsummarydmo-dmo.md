---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e3f3187073cfdf27f09331b74eae563be7a8caccbfc8023423d7b42c3bd81d2
title: Employee Development Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employeedevelopmentsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedevelopmentsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a41b48c8a6926a6a24780647b7569d3bae6da050b6932d89ecdb2577fe3a6c55
products:
  - Data 360
---
# Employee Development Summary DMO

## Object Properties

**Object API Name:** `ssot__EmployeeDevelopmentSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriod** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [AverageTrainingTimeNumber](#averagetrainingtimenumber)
- [BusinessFunctionCd](#businessfunctioncd)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriod](#disclsreportingperiod)
- [EmployeeCount](#employeecount)
- [EmployeePercentage](#employeepercentage)
- [EmployeeType](#employeetype)
- [Gender](#gender)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsBusinessFunctionAtRiskInd](#isbusinessfunctionatriskind)
- [KQ_DisclsReportingPeriod](#kq_disclsreportingperiod)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [ManagementLevelCd](#managementlevelcd)
- [Name](#name)
- [PercentBusinessFunctionAtRiskPct](#percentbusinessfunctionatriskpct)
- [ProgramCategory](#programcategory)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### AverageTrainingTimeNumber

- **Field API Name:** `ssot__AverageTrainingTimeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average training time that the employees have undertaken based on the gender or.

### BusinessFunctionCd

- **Field API Name:** `BusinessFunctionCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the business function of the employee. Possible values are:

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the employee development statistics.

### DisclsReportingPeriod

- **Field API Name:** `ssot__DisclsReportingPeriod__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the employee development statistics are generated.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of employees who attended the program based on the gender and employee.

### EmployeePercentage

- **Field API Name:** `ssot__EmployeePercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of employees who attended the program based on the gender and employee.

### EmployeeType

- **Field API Name:** `ssot__EmployeeType__c`
- **Data Type:** TEXT
- **Description:** The type of employees who attended the employee development program.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** The gender of employees who attended the employee development program.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBusinessFunctionAtRiskInd

- **Field API Name:** `IsBusinessFunctionAtRiskInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether business functions are at risk of corruption and bribery based on the company's tasks and responsibilities. The default value is

### KQ_DisclsReportingPeriod

- **Field API Name:** `KQ_DisclsReportingPeriod__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclsReportingPeriod

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### ManagementLevelCd

- **Field API Name:** `ManagementLevelCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the management level of the employee. Possible values are:

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### PercentBusinessFunctionAtRiskPct

- **Field API Name:** `PercentBusinessFunctionAtRiskPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of business functions at risk that are covered by training programs.

### ProgramCategory

- **Field API Name:** `ssot__ProgramCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the employee development program.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.
