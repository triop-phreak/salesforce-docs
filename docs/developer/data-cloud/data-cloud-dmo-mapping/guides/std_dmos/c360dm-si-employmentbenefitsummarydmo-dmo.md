---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a62b968d40ec6dd55db37a03a0c1b3a514f30398135ac16a44d593af84b819e7
title: Employment Benefit Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employmentbenefitsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employmentbenefitsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37825a552e43ce2af62d7747b0929990b7da1966e77c00795132765bced69faa
products:
  - Data 360
---
# Employment Benefit Summary DMO

## Object Properties

**Object API Name:** `ssot__EmploymentBenefitSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [BenefitUsage](#benefitusage)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryCd](#countrycd)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [EmployeeBenefitType](#employeebenefittype)
- [EmployeeCount](#employeecount)
- [EmployeePercentage](#employeepercentage)
- [EmploymentType](#employmenttype)
- [GenderCd](#gendercd)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsEmployeeEligible](#isemployeeeligible)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [Name](#name)
- [PercentageCalcType](#percentagecalctype)
- [PrimaryLocationName](#primarylocationname)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### BenefitUsage

- **Field API Name:** `ssot__BenefitUsage__c`
- **Data Type:** TEXT
- **Description:** The status of the benefit that's used by the employee. Possible values are: Entitled, Returned, Used.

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
- **Description:** The description of the employee benefit statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the reporting period. This field is a relationship field.

### EmployeeBenefitType

- **Field API Name:** `ssot__EmployeeBenefitType__c`
- **Data Type:** TEXT
- **Description:** The type of benefit offered by the organization. Possible values are: Disability and Invalidity Coverage, Health Care, Life Insurance, Other, Parental Leave, Retirement Provision, Stock Ownership.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of employees receiving the benefit.

### EmployeePercentage

- **Field API Name:** `ssot__EmployeePercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of employees receiving the benefit.

### EmploymentType

- **Field API Name:** `ssot__EmploymentType__c`
- **Data Type:** TEXT
- **Description:** The type of employment. Possible values are: All, Full-Time, Full-Time Equivalent, Non-Employee, Non-Guaranteed Hours, Part-Time, Permanent, Temporary.

### GenderCd

- **Field API Name:** `GenderCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the gender of employees who attended the employee development program. Possible values are:

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsEmployeeEligible

- **Field API Name:** `ssot__IsEmployeeEligible__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the employee is eligible for the benefit (true) or not (false). The default value is false.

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

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### PercentageCalcType

- **Field API Name:** `ssot__PercentageCalcType__c`
- **Data Type:** TEXT
- **Description:** The type of calculation used to determine the percentage of employees who received the benefit. Possible values are: Retention, Return to Work.

### PrimaryLocationName

- **Field API Name:** `ssot__PrimaryLocationName__c`
- **Data Type:** TEXT
- **Description:** The primary location from where the organization operates.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company. This field is a relationship field.
