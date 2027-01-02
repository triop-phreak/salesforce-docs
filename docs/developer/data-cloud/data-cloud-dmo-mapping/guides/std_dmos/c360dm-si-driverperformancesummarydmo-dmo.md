---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d604ea497876c171712a679f2f47e02fe5447840b7af9d1434d74b0f11e7ba9f
title: Driver Performance Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-driverperformancesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-driverperformancesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1bdd7b92320666b98f969bffc5873b934dae83da8f3ad87b333d9fb4248e749
products:
  - Data 360
---
# Driver Performance Summary DMO

## Object Properties

**Object API Name:** `ssot__DriverPerformanceSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DistanceTravelledUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **FuelConsumedUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [BrakeEventCount](#brakeeventcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistanceTravelledNumber](#distancetravellednumber)
- [DistanceTravelledUomId](#distancetravelleduomid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [FuelConsumedNumber](#fuelconsumednumber)
- [FuelConsumedUomId](#fuelconsumeduomid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactId](#kq_contactid)
- [KQ_DistanceTravelledUomId](#kq_distancetravelleduomid)
- [KQ_FuelConsumedUomId](#kq_fuelconsumeduomid)
- [KQ_Id](#kq_id)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [OperatorId](#operatorid)
- [ShiftCount](#shiftcount)
- [TelematicsProviderId](#telematicsproviderid)
- [ViolationCount](#violationcount)

### BrakeEventCount

- **Field API Name:** `ssot__BrakeEventCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of brake events generated for the vehicle during the driver's performance period.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The Id of the contact who is an asset operator.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistanceTravelledNumber

- **Field API Name:** `ssot__DistanceTravelledNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total distance traveled by the vehicle during the driver's performance period.

### DistanceTravelledUomId

- **Field API Name:** `ssot__DistanceTravelledUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for distance traveled by a vehicle.

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of events for which performance is considered.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of events for which performance is considered.

### FuelConsumedNumber

- **Field API Name:** `ssot__FuelConsumedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total fuel consumed by the vehicle during the driver's performance period.

### FuelConsumedUomId

- **Field API Name:** `ssot__FuelConsumedUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for fuel consumed by a vehicle.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DriverPerformanceSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_DistanceTravelledUomId

- **Field API Name:** `KQ_DistanceTravelledUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceTravelledUomId

### KQ_FuelConsumedUomId

- **Field API Name:** `KQ_FuelConsumedUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FuelConsumedUomId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### OperatorId

- **Field API Name:** `ssot__OperatorId__c`
- **Data Type:** TEXT
- **Description:** The id of the operator who is operating on the asset.

### ShiftCount

- **Field API Name:** `ssot__ShiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of shifts attended by the asset operator.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### ViolationCount

- **Field API Name:** `ssot__ViolationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of violations attended by the asset operator.
