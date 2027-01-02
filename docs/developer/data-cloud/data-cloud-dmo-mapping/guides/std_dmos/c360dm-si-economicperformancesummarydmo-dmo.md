---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81a00863207f99696a30ea02f3009c91c546ac07d80f959ccddf3c8b50a365a7
title: Economic Performance Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-economicperformancesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-economicperformancesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ec428aadb4497fd5f190fd20bc5e660aac7e356e02e4f8011e034a9aea3072e
products:
  - Data 360
---
# Economic Performance Summary DMO

## Object Properties

**Object API Name:** `ssot__EconomicPerformanceSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [Market](#market)
- [Name](#name)
- [PerformanceCategoryName](#performancecategoryname)
- [PerformanceTypeName](#performancetypename)
- [Region](#region)
- [SubsidiaryAccountId](#subsidiaryaccountid)
- [TotalAmount](#totalamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country for which the economic performance statistics are being reported.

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
- **Description:** The description of the economic performance statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the economic performance statistics are generated.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EconomicPerformanceSummary record. Maximum size is 15 characters.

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

### Market

- **Field API Name:** `ssot__Market__c`
- **Data Type:** TEXT
- **Description:** The market for which the economic performance statistics are being reported.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### PerformanceCategoryName

- **Field API Name:** `ssot__PerformanceCategoryName__c`
- **Data Type:** TEXT
- **Description:** The category of economic performance.

### PerformanceTypeName

- **Field API Name:** `ssot__PerformanceTypeName__c`
- **Data Type:** TEXT
- **Description:** The type of economic performance.

### Region

- **Field API Name:** `ssot__Region__c`
- **Data Type:** TEXT
- **Description:** The region for which the economic performance statistics are being reported.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total economic performance amount according to a combination of performance category and performance type based on country, region, and market.
