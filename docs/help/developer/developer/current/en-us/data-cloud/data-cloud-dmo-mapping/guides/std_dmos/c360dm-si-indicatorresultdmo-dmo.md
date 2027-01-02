---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d9ecda598c7fd47759abf6e920085dd5c5ec9bee8ea18420036615c47197f4d
title: Indicator Result DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-indicatorresultdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatorresultdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76b6949a85ecff8ba721febaf30f3542156b49bac977a313e3356d1f44c1c260
products:
  - Data 360
---
# Indicator Result DMO

## Object Properties

**Object API Name:** `ssot__IndicatorResult__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndicatorPerformancePeriodId** has a FOREIGNKEY relationship with the [Indicator Performance Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatorperformanceperioddmo-dmo.md) `Id` field.


## Fields

- [CalculationMethod](#calculationmethod)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Denominator](#denominator)
- [FlowDefinitionApiName](#flowdefinitionapiname)
- [FlowVersion](#flowversion)
- [Id](#id)
- [IndicatorPerformancePeriodId](#indicatorperformanceperiodid)
- [IndicatorResultType](#indicatorresulttype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndicatorPerformancePeriodId](#kq_indicatorperformanceperiodid)
- [MeasurementDate](#measurementdate)
- [Name](#name)
- [Numerator](#numerator)
- [ResultValueNumber](#resultvaluenumber)

### CalculationMethod

- **Field API Name:** `ssot__CalculationMethod__c`
- **Data Type:** TEXT
- **Description:** Whether the indicator result was added manually or calculated by automation.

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

### Denominator

- **Field API Name:** `ssot__Denominator__c`
- **Data Type:** DOUBLE
- **Description:** The denominator in automatically-calculated results that are an average or percent.

### FlowDefinitionApiName

- **Field API Name:** `ssot__FlowDefinitionApiName__c`
- **Data Type:** TEXT
- **Description:** The API name of the flow definition associated with this indicator result.

### FlowVersion

- **Field API Name:** `ssot__FlowVersion__c`
- **Data Type:** DOUBLE
- **Description:** The version of the flow that calculated this result.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this IndicatorResult record. Maximum size is 15 characters.

### IndicatorPerformancePeriodId

- **Field API Name:** `ssot__IndicatorPerformancePeriodId__c`
- **Data Type:** TEXT
- **Description:** The indicator performance period for which the result is defined.

### IndicatorResultType

- **Field API Name:** `ssot__IndicatorResultType__c`
- **Data Type:** TEXT
- **Description:** The type of the result for the time period.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndicatorPerformancePeriodId

- **Field API Name:** `KQ_IndicatorPerformancePeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndicatorPerformancePeriodId

### MeasurementDate

- **Field API Name:** `ssot__MeasurementDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the indicator result is measured.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the indicator result.

### Numerator

- **Field API Name:** `ssot__Numerator__c`
- **Data Type:** DOUBLE
- **Description:** The numerator in automatically-calculated results that are an average or percent.

### ResultValueNumber

- **Field API Name:** `ssot__ResultValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The result for the indicator performance period.
