---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97185810c7d9b92928b48a077908514e2166c5c5eb222f449cfc956506bbc8f0
title: Pay Grade Step DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paygradestepdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradestepdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3a928f35268e9cf5ea936edfcd7d0665fa52a81e77b28e828969bac0ff862b3
products:
  - Data 360
---
# Pay Grade Step DMO

## Object Properties

**Object API Name:** `ssot__PayGradeStep__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PayGradeId** has a FOREIGNKEY relationship with the [Pay Grade DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [HourlyBasicRateAmount](#hourlybasicrateamount)
- [HourlyOvertimeRateAmount](#hourlyovertimerateamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PayGradeId](#kq_paygradeid)
- [MaximumAnnualSalaryAmount](#maximumannualsalaryamount)
- [MinimumAnnualSalaryAmount](#minimumannualsalaryamount)
- [Name](#name)
- [PayGradeId](#paygradeid)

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
- **Description:** The description for the pay grade step.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the pay grade step is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the pay grade step is no longer effective.

### HourlyBasicRateAmount

- **Field API Name:** `ssot__HourlyBasicRateAmount__c`
- **Data Type:** DOUBLE
- **Description:** The hourly basic rate for the pay grade step.

### HourlyOvertimeRateAmount

- **Field API Name:** `ssot__HourlyOvertimeRateAmount__c`
- **Data Type:** DOUBLE
- **Description:** The hourly overtime rate for the pay grade step.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PayGradeStep record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PayGradeId

- **Field API Name:** `KQ_PayGradeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayGradeId

### MaximumAnnualSalaryAmount

- **Field API Name:** `ssot__MaximumAnnualSalaryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum annual salary for the pay grade step.

### MinimumAnnualSalaryAmount

- **Field API Name:** `ssot__MinimumAnnualSalaryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The minimum annual salary for the pay grade step.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the pay grade step.

### PayGradeId

- **Field API Name:** `ssot__PayGradeId__c`
- **Data Type:** TEXT
- **Description:** The pay grade associated with the pay grade step.
