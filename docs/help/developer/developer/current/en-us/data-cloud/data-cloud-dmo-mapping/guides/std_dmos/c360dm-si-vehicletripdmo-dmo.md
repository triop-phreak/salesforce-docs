---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b21eca861066de6da2a3dd71545b04c1a0b830b50ac6a9e5b5e99dbb7ce8abf4
title: Vehicle Trip DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicletripdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicletripdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04c25037b8297075ad20e4d4ca60c5780e5f227d6dbc336d96dceced00f877e1
products:
  - Data 360
---
# Vehicle Trip DMO

## Object Properties

**Object API Name:** `ssot__VehicleTrip__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TripCostUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.
- **OdometerReadingUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **IdleDurationUnitofMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **RunDurationUnitofMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PauseDurationUnitofMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **FuelConsumptionUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AverageSpeedUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AssetCategory](#assetcategory)
- [AssetId](#assetid)
- [AssetUniqueId](#assetuniqueid)
- [AverageSpeedNumber](#averagespeednumber)
- [AverageSpeedUomId](#averagespeeduomid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndLocationLatitude](#endlocationlatitude)
- [EndLocationLongitude](#endlocationlongitude)
- [FinalOdometerReadingNumber](#finalodometerreadingnumber)
- [FuelConsumptionNumber](#fuelconsumptionnumber)
- [FuelConsumptionUomId](#fuelconsumptionuomid)
- [Id](#id)
- [IdleDurationQuantity](#idledurationquantity)
- [IdleDurationUnitofMeasure](#idledurationunitofmeasure)
- [InitialOdometerReadingNumber](#initialodometerreadingnumber)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_AverageSpeedUomId](#kq_averagespeeduomid)
- [KQ_FuelConsumptionUomId](#kq_fuelconsumptionuomid)
- [KQ_Id](#kq_id)
- [KQ_IdleDurationUnitofMeasure](#kq_idledurationunitofmeasure)
- [KQ_OdometerReadingUomId](#kq_odometerreadinguomid)
- [KQ_PauseDurationUnitofMeasure](#kq_pausedurationunitofmeasure)
- [KQ_RunDurationUnitofMeasure](#kq_rundurationunitofmeasure)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [KQ_TripCostUomId](#kq_tripcostuomid)
- [KQ_VehicleId](#kq_vehicleid)
- [OdometerReadingUomId](#odometerreadinguomid)
- [OperatorId](#operatorid)
- [PauseDurationQuantity](#pausedurationquantity)
- [PauseDurationUnitofMeasure](#pausedurationunitofmeasure)
- [RoadType](#roadtype)
- [RunDurationQuantity](#rundurationquantity)
- [RunDurationUnitofMeasure](#rundurationunitofmeasure)
- [ShiftEndTime](#shiftendtime)
- [ShiftId](#shiftid)
- [ShiftStartTime](#shiftstarttime)
- [StartLocationLatitude](#startlocationlatitude)
- [StartLocationLongitude](#startlocationlongitude)
- [TelematicsProviderId](#telematicsproviderid)
- [TollCount](#tollcount)
- [TripCostAmount](#tripcostamount)
- [TripCostUomId](#tripcostuomid)
- [VehicleId](#vehicleid)

### AssetCategory

- **Field API Name:** `ssot__AssetCategory__c`
- **Data Type:** TEXT
- **Description:** The type of the Asset for which telematics data is being captured, possbile values are: Vehicle, Generator, Airplane, Harvester.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The salesforce asset id which is associated with the asset operation record.

### AssetUniqueId

- **Field API Name:** `ssot__AssetUniqueId__c`
- **Data Type:** TEXT
- **Description:** Represents unique serial number of the asset.

### AverageSpeedNumber

- **Field API Name:** `ssot__AverageSpeedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average speed of a vehicle during a trip.

### AverageSpeedUomId

- **Field API Name:** `ssot__AverageSpeedUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the vehicle's average speed duriing a trip.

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

### EndLocationLatitude

- **Field API Name:** `ssot__EndLocationLatitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude of a location where a trip ends.

### EndLocationLongitude

- **Field API Name:** `ssot__EndLocationLongitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude of a location where a trip ends.

### FinalOdometerReadingNumber

- **Field API Name:** `ssot__FinalOdometerReadingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The odometer reading of a vehicle when a trip ends.

### FuelConsumptionNumber

- **Field API Name:** `ssot__FuelConsumptionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel consumed by a vehicle during a trip.

### FuelConsumptionUomId

- **Field API Name:** `ssot__FuelConsumptionUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the vehicle's fuel consumption duriing a trip.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VehicleTrip record. Maximum size is 15 characters.

### IdleDurationQuantity

- **Field API Name:** `ssot__IdleDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The duration for which the operation was idle.

### IdleDurationUnitofMeasure

- **Field API Name:** `ssot__IdleDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** The Unit in which the idle duration is measured.

### InitialOdometerReadingNumber

- **Field API Name:** `ssot__InitialOdometerReadingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The odometer reading of a vehicle when a trip starts.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_AverageSpeedUomId

- **Field API Name:** `KQ_AverageSpeedUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AverageSpeedUomId

### KQ_FuelConsumptionUomId

- **Field API Name:** `KQ_FuelConsumptionUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FuelConsumptionUomId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IdleDurationUnitofMeasure

- **Field API Name:** `KQ_IdleDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IdleDurationUnitofMeasure

### KQ_OdometerReadingUomId

- **Field API Name:** `KQ_OdometerReadingUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OdometerReadingUomId

### KQ_PauseDurationUnitofMeasure

- **Field API Name:** `KQ_PauseDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PauseDurationUnitofMeasure

### KQ_RunDurationUnitofMeasure

- **Field API Name:** `KQ_RunDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RunDurationUnitofMeasure

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### KQ_TripCostUomId

- **Field API Name:** `KQ_TripCostUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TripCostUomId

### KQ_VehicleId

- **Field API Name:** `KQ_VehicleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleId

### OdometerReadingUomId

- **Field API Name:** `ssot__OdometerReadingUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the vehicle's odometer reading during a trip.

### OperatorId

- **Field API Name:** `ssot__OperatorId__c`
- **Data Type:** TEXT
- **Description:** Represents  the id of the operator  associated with asset operation.

### PauseDurationQuantity

- **Field API Name:** `ssot__PauseDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The Duration when the operation was stopped.

### PauseDurationUnitofMeasure

- **Field API Name:** `ssot__PauseDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** The Unit in which the pause duration is measured.

### RoadType

- **Field API Name:** `ssot__RoadType__c`
- **Data Type:** TEXT
- **Description:** The type of road related to a vehicle trip.

### RunDurationQuantity

- **Field API Name:** `ssot__RunDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The Duration for which the operation was running.

### RunDurationUnitofMeasure

- **Field API Name:** `ssot__RunDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** The Unit in which the run duration is measured.

### ShiftEndTime

- **Field API Name:** `ssot__ShiftEndTime__c`
- **Data Type:** DATETIME
- **Description:** The End date and time of the operation shift.

### ShiftId

- **Field API Name:** `ssot__ShiftId__c`
- **Data Type:** TEXT
- **Description:** The id of the shift associated with asset operation.

### ShiftStartTime

- **Field API Name:** `ssot__ShiftStartTime__c`
- **Data Type:** DATETIME
- **Description:** The Start date and time of the operation shift.

### StartLocationLatitude

- **Field API Name:** `ssot__StartLocationLatitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude of a location from where a trip starts.

### StartLocationLongitude

- **Field API Name:** `ssot__StartLocationLongitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude of a location from where a trip starts.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### TollCount

- **Field API Name:** `ssot__TollCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of tolls encountered durring a trip.

### TripCostAmount

- **Field API Name:** `ssot__TripCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total expenses incurred for a trip.

### TripCostUomId

- **Field API Name:** `ssot__TripCostUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the cost of a trip.

### VehicleId

- **Field API Name:** `ssot__VehicleId__c`
- **Data Type:** TEXT
- **Description:** The id of a vehicle related to a trip.
