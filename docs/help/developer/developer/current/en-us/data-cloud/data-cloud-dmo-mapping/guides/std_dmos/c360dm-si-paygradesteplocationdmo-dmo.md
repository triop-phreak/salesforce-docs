---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c99147c312a0720d4091f2115ac5e379a116048dce78c328e19fc067eb1784f
title: Pay Grade Step Location DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paygradesteplocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradesteplocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293aa5593479da47afffe2941dfc62230da34e85827639330bfca3e2bd6e8f0b
products:
  - Data 360
---
# Pay Grade Step Location DMO

## Object Properties

**Object API Name:** `ssot__PayGradeStepLocation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PayGradeStepId** has a FOREIGNKEY relationship with the [Pay Grade Step DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradestepdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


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
- [KQ_LocationId](#kq_locationid)
- [KQ_PayGradeStepId](#kq_paygradestepid)
- [LocationId](#locationid)
- [MaximumAnnualSalaryAmount](#maximumannualsalaryamount)
- [MinimumAnnualSalaryAmount](#minimumannualsalaryamount)
- [Name](#name)
- [PayGradeStepId](#paygradestepid)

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
- **Description:** The description of the pay grade step location.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the pay grade step location is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the pay grade step location is no longer effective.

### HourlyBasicRateAmount

- **Field API Name:** `ssot__HourlyBasicRateAmount__c`
- **Data Type:** DOUBLE
- **Description:** The hourly basic rate for the pay grade step location.

### HourlyOvertimeRateAmount

- **Field API Name:** `ssot__HourlyOvertimeRateAmount__c`
- **Data Type:** DOUBLE
- **Description:** The hourly overtime rate for the pay grade step location.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PayGradeStepLocation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_PayGradeStepId

- **Field API Name:** `KQ_PayGradeStepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayGradeStepId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location associated with the pay grade step location.

### MaximumAnnualSalaryAmount

- **Field API Name:** `ssot__MaximumAnnualSalaryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum annual salary for the pay grade step location.

### MinimumAnnualSalaryAmount

- **Field API Name:** `ssot__MinimumAnnualSalaryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The minimum annual salary for the pay grade step location.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the pay grade step location.

### PayGradeStepId

- **Field API Name:** `ssot__PayGradeStepId__c`
- **Data Type:** TEXT
- **Description:** The pay grade associated with the pay grade step location.
