---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4566ea9505f63b83ffb0c62ea085c6e4d87854b4897e3c65524da07a3d5b1ec2
title: Employment Compensation Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employmentcompensationsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employmentcompensationsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1f00e75507d0f3a3a7bb2303e49286a473f64c2aa50e115acdd897ceef60126
products:
  - Data 360
---
# Employment Compensation Summary DMO

Represents information about stakeholder engagement to assess the importance of environmental, social, and governance (ESG) issues for them.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmploymentCompensationSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AverageHourlyWageAmt](#averagehourlywageamt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryCd](#countrycd)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [EmpCompensationSummaryName](#empcompensationsummaryname)
- [FacilityType](#facilitytype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [MinimumWageEmployeePercent](#minimumwageemployeepercent)
- [RegionCd](#regioncd)
- [S1AdequateWagePercent](#s1adequatewagepercent)
- [S1AnnlTotRemunHpdIndvAmt](#s1annltotremunhpdindvamt)
- [S1AvgGrHrlyPayFmlEmpAmt](#s1avggrhrlypayfmlempamt)
- [S1AvgGrHrlyPayMaleEmpAmt](#s1avggrhrlypaymaleempamt)
- [S1MdnAnnlTotRemunEmpAmt](#s1mdnannltotremunempamt)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### AverageHourlyWageAmt

- **Field API Name:** `AverageHourlyWageAmt__c`
- **Data Type:** CURRENCY
- **Description:** The average hourly wage of the employees.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryCd

- **Field API Name:** `CountryCd__c`
- **Data Type:** TEXT
- **Description:** The country where the employees work.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the employment compensation summary.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period that the employment compensation summary applies to.

### EmpCompensationSummaryName

- **Field API Name:** `EmpCompensationSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the employment compensation summary record.

### FacilityType

- **Field API Name:** `FacilityType__c`
- **Data Type:** TEXT
- **Description:** The type of facility where the employees work.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the employment compensation summary record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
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

### MinimumWageEmployeePercent

- **Field API Name:** `MinimumWageEmployeePercent__c`
- **Data Type:** TEXT
- **Description:** The percentage of employees who earn the minimum wage.

### RegionCd

- **Field API Name:** `RegionCd__c`
- **Data Type:** TEXT
- **Description:** The region within the country where the employees work.

### S1AdequateWagePercent

- **Field API Name:** `S1AdequateWagePercent__c`
- **Data Type:** TEXT
- **Description:** The percentage of employees whose wages are adequate to meet the needs of a worker and their family.

### S1AnnlTotRemunHpdIndvAmt

- **Field API Name:** `S1AnnlTotRemunHpdIndvAmt__c`
- **Data Type:** CURRENCY
- **Description:** The annual total remuneration of the highest-paid individual.

### S1AvgGrHrlyPayFmlEmpAmt

- **Field API Name:** `S1AvgGrHrlyPayFmlEmpAmt__c`
- **Data Type:** CURRENCY
- **Description:** The average gross hourly pay of female employees.

### S1AvgGrHrlyPayMaleEmpAmt

- **Field API Name:** `S1AvgGrHrlyPayMaleEmpAmt__c`
- **Data Type:** CURRENCY
- **Description:** The average gross hourly pay of male employees.

### S1MdnAnnlTotRemunEmpAmt

- **Field API Name:** `S1MdnAnnlTotRemunEmpAmt__c`
- **Data Type:** CURRENCY
- **Description:** The median annual total remuneration of all employees.

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.
