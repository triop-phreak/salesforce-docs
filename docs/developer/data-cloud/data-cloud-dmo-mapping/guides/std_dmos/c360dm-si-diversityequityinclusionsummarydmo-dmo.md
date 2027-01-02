---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98c65d26f816d0823b0961511ca7c172f9dbe4ccfb5d57f86b24a9d472db7ab3
title: Diversity Equity Inclusion Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diversityequityinclusionsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diversityequityinclusionsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32d3afbfc15d6aabe045228d06833f6105b5349bf3cdac613182d684ba338dc3
products:
  - Data 360
---
# Diversity Equity Inclusion Summary DMO

## Object Properties

**Object API Name:** `ssot__DiversityEquityInclusionSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [AgeGroup](#agegroup)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [DiversityCategory](#diversitycategory)
- [DiversityType](#diversitytype)
- [EmployeeCount](#employeecount)
- [EmployeePercentage](#employeepercentage)
- [EmployeeType](#employeetype)
- [EmploymentType](#employmenttype)
- [Gender](#gender)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [LocationId](#locationid)
- [ManagementLevelCd](#managementlevelcd)
- [Name](#name)
- [Race](#race)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### AgeGroup

- **Field API Name:** `ssot__AgeGroup__c`
- **Data Type:** TEXT
- **Description:** The age group of an employee.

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
- **Description:** The description of the diversity equity inclusion statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the diversity equity inclusion statistics are generated.

### DiversityCategory

- **Field API Name:** `ssot__DiversityCategory__c`
- **Data Type:** TEXT
- **Description:** The category of employee diversity.

### DiversityType

- **Field API Name:** `ssot__DiversityType__c`
- **Data Type:** TEXT
- **Description:** The type of employee diversity.

### EmployeeCount

- **Field API Name:** `EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of employees within the tax jurisdiction.

### EmployeePercentage

- **Field API Name:** `ssot__EmployeePercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of employees according to the unique combination of diversity category and type based on gender, age group, race and location.

### EmployeeType

- **Field API Name:** `ssot__EmployeeType__c`
- **Data Type:** TEXT
- **Description:** The type of employee that's  a part of the diversity statistic.

### EmploymentType

- **Field API Name:** `ssot__EmploymentType__c`
- **Data Type:** TEXT
- **Description:** The type of employment that's included in the diversity statistic.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** The gender of an employee.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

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

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location of an employee.

### ManagementLevelCd

- **Field API Name:** `ManagementLevelCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the management level of the employee. Possible values are:

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### Race

- **Field API Name:** `ssot__Race__c`
- **Data Type:** TEXT
- **Description:** The race of an employee.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.
