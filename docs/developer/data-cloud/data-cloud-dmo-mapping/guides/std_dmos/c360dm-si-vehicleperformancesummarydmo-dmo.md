---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75cfc1c7fd7611791d0e3c3ae0dde9fe74a016981d1a608730e6eb5959084a08
title: Vehicle Performance Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicleperformancesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleperformancesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e47f5cdb9e9a86ca317a130a704a44aa9773b9c6ae74b83d33cc1f0aad861a7
products:
  - Data 360
---
# Vehicle Performance Summary DMO

## Object Properties

**Object API Name:** `ssot__VehiclePerformanceSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **FuelEfficiencyUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **FuelConsumedUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DistanceTraveledUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AssetCategory](#assetcategory)
- [AssetId](#assetid)
- [AssetPerformanceSummaryId](#assetperformancesummaryid)
- [AssetUniqueId](#assetuniqueid)
- [BrakingEfficiency](#brakingefficiency)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CriticalEventCount](#criticaleventcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistanceTraveledNumber](#distancetravelednumber)
- [DistanceTraveledUomId](#distancetraveleduomid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [EngineEfficiency](#engineefficiency)
- [FaultEventCount](#faulteventcount)
- [FuelConsumedNumber](#fuelconsumednumber)
- [FuelConsumedUomId](#fuelconsumeduomid)
- [FuelEfficiencyNumber](#fuelefficiencynumber)
- [FuelEfficiencyUomId](#fuelefficiencyuomid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_DistanceTraveledUomId](#kq_distancetraveleduomid)
- [KQ_FuelConsumedUomId](#kq_fuelconsumeduomid)
- [KQ_FuelEfficiencyUomId](#kq_fuelefficiencyuomid)
- [KQ_Id](#kq_id)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [KQ_VehicleId](#kq_vehicleid)
- [OperatorViolationCount](#operatorviolationcount)
- [ShiftCount](#shiftcount)
- [TelematicsProviderId](#telematicsproviderid)
- [VehicleId](#vehicleid)

### AssetCategory

- **Field API Name:** `ssot__AssetCategory__c`
- **Data Type:** TEXT
- **Description:** The type of the Asset for which telematics data is being captured, possbile values are: Vehicle, Generator, Airplane, Harvester.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The salesforce asset id which is associated with the asset operation record.

### AssetPerformanceSummaryId

- **Field API Name:** `ssot__AssetPerformanceSummaryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssetUniqueId

- **Field API Name:** `ssot__AssetUniqueId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### BrakingEfficiency

- **Field API Name:** `ssot__BrakingEfficiency__c`
- **Data Type:** TEXT
- **Description:** The braking efficiency of the vehicle for which performance data is generated.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CriticalEventCount

- **Field API Name:** `ssot__CriticalEventCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of critical events.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistanceTraveledNumber

- **Field API Name:** `ssot__DistanceTraveledNumber__c`
- **Data Type:** DOUBLE
- **Description:** The distance traveled by a vehicle for which performance data is generated.

### DistanceTraveledUomId

- **Field API Name:** `ssot__DistanceTraveledUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the distance traveled by a vehicle.

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of events for which performance is considered.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of events for which performance is considered.

### EngineEfficiency

- **Field API Name:** `ssot__EngineEfficiency__c`
- **Data Type:** TEXT
- **Description:** The engine efficiency of the vehicle for which performance data is generated.

### FaultEventCount

- **Field API Name:** `ssot__FaultEventCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of fault events.

### FuelConsumedNumber

- **Field API Name:** `ssot__FuelConsumedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel consumed by a vehicle for which performance data is generated.

### FuelConsumedUomId

- **Field API Name:** `ssot__FuelConsumedUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the fuel consumed by a vehicle.

### FuelEfficiencyNumber

- **Field API Name:** `ssot__FuelEfficiencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel efficiency of the vehicle for which performance data is generated.

### FuelEfficiencyUomId

- **Field API Name:** `ssot__FuelEfficiencyUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the fuel efficiency of the vehicle.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VehiclePerformanceSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_DistanceTraveledUomId

- **Field API Name:** `KQ_DistanceTraveledUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceTraveledUomId

### KQ_FuelConsumedUomId

- **Field API Name:** `KQ_FuelConsumedUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FuelConsumedUomId

### KQ_FuelEfficiencyUomId

- **Field API Name:** `KQ_FuelEfficiencyUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FuelEfficiencyUomId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### KQ_VehicleId

- **Field API Name:** `KQ_VehicleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleId

### OperatorViolationCount

- **Field API Name:** `ssot__OperatorViolationCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of operator violations.

### ShiftCount

- **Field API Name:** `ssot__ShiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the number of shifts.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### VehicleId

- **Field API Name:** `ssot__VehicleId__c`
- **Data Type:** TEXT
- **Description:** The id of the vehicle for which performance data is generated.
