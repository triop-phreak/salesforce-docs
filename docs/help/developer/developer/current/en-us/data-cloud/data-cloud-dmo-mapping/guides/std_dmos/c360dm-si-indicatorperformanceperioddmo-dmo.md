---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27f0a1c103062a5120be32396b3610ff69ee0ed990a935b4193a9de94de0602a
title: Indicator Performance Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-indicatorperformanceperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatorperformanceperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1e5fe20ea5b542aef8f9965e649a9c1f332547a2d9acd5e2c29bfbe12f1fc6e
products:
  - Data 360
---
# Indicator Performance Period DMO

## Object Properties

**Object API Name:** `ssot__IndicatorPerformancePeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TimePeriodId** has a FOREIGNKEY relationship with the [Time Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-timeperioddmo-dmo.md) `Id` field.
- **IndicatorAssignmentId** has a FOREIGNKEY relationship with the [Indicator Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatorassignmentdmo-dmo.md) `Id` field.


## Fields

- [BaselineValueNumber](#baselinevaluenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndicatorAssignmentId](#indicatorassignmentid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndicatorAssignmentId](#kq_indicatorassignmentid)
- [KQ_TimePeriodId](#kq_timeperiodid)
- [LastMeasurementDate](#lastmeasurementdate)
- [LastResultValueNumber](#lastresultvaluenumber)
- [Name](#name)
- [TargetProgress](#targetprogress)
- [TargetValueNumber](#targetvaluenumber)
- [TimePeriodId](#timeperiodid)

### BaselineValueNumber

- **Field API Name:** `ssot__BaselineValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value of the indicator assignment at the beginning of the indicator performance period.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this IndicatorPerformancePeriod record. Maximum size is 15 characters.

### IndicatorAssignmentId

- **Field API Name:** `ssot__IndicatorAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The indicator assignment that's  associated with the indicator performance period.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndicatorAssignmentId

- **Field API Name:** `KQ_IndicatorAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndicatorAssignmentId

### KQ_TimePeriodId

- **Field API Name:** `KQ_TimePeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TimePeriodId

### LastMeasurementDate

- **Field API Name:** `ssot__LastMeasurementDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the last result value was measured. This value is rolled up from indicator result.

### LastResultValueNumber

- **Field API Name:** `ssot__LastResultValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The result value from the most recently measured indicator result. This value is rolled up from indicator result.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the indicator performance period.

### TargetProgress

- **Field API Name:** `ssot__TargetProgress__c`
- **Data Type:** TEXT
- **Description:** The progress of the target within the time period.

### TargetValueNumber

- **Field API Name:** `ssot__TargetValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The target value of the indicator assignment within the time period.

### TimePeriodId

- **Field API Name:** `ssot__TimePeriodId__c`
- **Data Type:** TEXT
- **Description:** The time period associated with the indicator performance period.
