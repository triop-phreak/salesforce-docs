---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8e09e50b19f735b8d89cb5a4c594739d933c786f388c883fe205b0e0a5c151b
title: Vehicle Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicledefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f829032b93393dd11b17803147540d06d7951d5b006569ca68c9ff598557dd6
products:
  - Data 360
---
# Vehicle Definition DMO

## Object Properties

**Object API Name:** `ssot__VehicleDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccelerationTimeText](#accelerationtimetext)
- [AdBlueCapacityNumber](#adbluecapacitynumber)
- [AdBlueCapacityUomId](#adbluecapacityuomid)
- [AuxiliaryBatteryTypeText](#auxiliarybatterytypetext)
- [BatteryCapacityNumber](#batterycapacitynumber)
- [BatteryCapacityUomId](#batterycapacityuomid)
- [BodyTypeText](#bodytypetext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Co2EmissionNumber](#co2emissionnumber)
- [Co2EmissionUomId](#co2emissionuomid)
- [CombinedFuelEconomyText](#combinedfueleconomytext)
- [CombinedFuelEconomyUomId](#combinedfueleconomyuomid)
- [CurbWeightNumber](#curbweightnumber)
- [CurbWeightUomId](#curbweightuomid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DoorCount](#doorcount)
- [DoorStyleType](#doorstyletype)
- [DrivetrainType](#drivetraintype)
- [EmissionStandardTypeText](#emissionstandardtypetext)
- [EngineCubicCapacityNumber](#enginecubiccapacitynumber)
- [EngineName](#enginename)
- [ExtraUrbanFuelEconomyNumber](#extraurbanfueleconomynumber)
- [ExtraUrbanFuelEconomyUomId](#extraurbanfueleconomyuomid)
- [FuelEfficiencyClassText](#fuelefficiencyclasstext)
- [FuelTankCapacityNumber](#fueltankcapacitynumber)
- [FuelTankCapacityUomId](#fueltankcapacityuomid)
- [FuelType](#fueltype)
- [GeoCountry](#geocountry)
- [HeightNumber](#heightnumber)
- [HeightUomId](#heightuomid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LengthNumber](#lengthnumber)
- [LengthUomId](#lengthuomid)
- [MainBatteryTypeText](#mainbatterytypetext)
- [MaximumBatteryRangeNumber](#maximumbatteryrangenumber)
- [MaximumBatteryRangeUomId](#maximumbatteryrangeuomid)
- [MaximumGrossWeightNumber](#maximumgrossweightnumber)
- [MaximumGrossWeightUomId](#maximumgrossweightuomid)
- [MaximumTorqueNumber](#maximumtorquenumber)
- [MaximumTorqueUomId](#maximumtorqueuomid)
- [MinimumBatteryRangeNumber](#minimumbatteryrangenumber)
- [MinimumBatteryRangeUomId](#minimumbatteryrangeuomid)
- [ModelCode](#modelcode)
- [Name](#name)
- [NoxEmissionNumber](#noxemissionnumber)
- [NoxEmissionUomId](#noxemissionuomid)
- [ProductId](#productid)
- [TopSpeedNumber](#topspeednumber)
- [TopSpeedUomId](#topspeeduomid)
- [TotalPowerNumber](#totalpowernumber)
- [TotalPowerUomId](#totalpoweruomid)
- [TransmissionType](#transmissiontype)
- [TrimTypeText](#trimtypetext)
- [UrbanFuelEconomyNumber](#urbanfueleconomynumber)
- [UrbanFuelEconomyUomId](#urbanfueleconomyuomid)
- [VariantName](#variantname)
- [VehicleClassText](#vehicleclasstext)
- [WheelBaseNumber](#wheelbasenumber)
- [WheelBaseUomId](#wheelbaseuomid)
- [WidthNumber](#widthnumber)
- [WidthUomId](#widthuomid)

### AccelerationTimeText

- **Field API Name:** `ssot__AccelerationTimeText__c`
- **Data Type:** TEXT
- **Description:** The acceleration time of the vehicle.

### AdBlueCapacityNumber

- **Field API Name:** `ssot__AdBlueCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The AdBlue fluid capacity of the vehicle.

### AdBlueCapacityUomId

- **Field API Name:** `ssot__AdBlueCapacityUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the AdBlue fluid capacity of the vehicle.

### AuxiliaryBatteryTypeText

- **Field API Name:** `ssot__AuxiliaryBatteryTypeText__c`
- **Data Type:** TEXT
- **Description:** The type of auxiliary battery used in the vehicle.

### BatteryCapacityNumber

- **Field API Name:** `ssot__BatteryCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The capacity of the battery fitted in the vehicle.

### BatteryCapacityUomId

- **Field API Name:** `ssot__BatteryCapacityUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the capacity of the battery fitted in the vehicle.

### BodyTypeText

- **Field API Name:** `ssot__BodyTypeText__c`
- **Data Type:** TEXT
- **Description:** The body type of the vehicle.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Co2EmissionNumber

- **Field API Name:** `ssot__Co2EmissionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The amount of CO2 that's emitted by the vehicle.

### Co2EmissionUomId

- **Field API Name:** `ssot__Co2EmissionUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the amount of CO2 that's emitted by the vehicle.

### CombinedFuelEconomyText

- **Field API Name:** `ssot__CombinedFuelEconomyText__c`
- **Data Type:** DOUBLE
- **Description:** The overall fuel consumption, which is the total of urban and extra-urban fuel consumption.

### CombinedFuelEconomyUomId

- **Field API Name:** `ssot__CombinedFuelEconomyUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of overall fuel consumption, which is the total of urban and extra-urban fuel consumption.

### CurbWeightNumber

- **Field API Name:** `ssot__CurbWeightNumber__c`
- **Data Type:** DOUBLE
- **Description:** The weight of the vehicle without any payload, such as fuel, passengers, cargo, and so on.

### CurbWeightUomId

- **Field API Name:** `ssot__CurbWeightUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the weight of the vehicle without any payload, such as fuel, passengers, cargo, and so on.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DoorCount

- **Field API Name:** `ssot__DoorCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of doors in the vehicle.

### DoorStyleType

- **Field API Name:** `ssot__DoorStyleType__c`
- **Data Type:** TEXT
- **Description:** The door style of the vehicle.

### DrivetrainType

- **Field API Name:** `ssot__DrivetrainType__c`
- **Data Type:** TEXT
- **Description:** The drivetrain system implemented in the vehicle.

### EmissionStandardTypeText

- **Field API Name:** `ssot__EmissionStandardTypeText__c`
- **Data Type:** TEXT
- **Description:** The generation of the vehicle.

### EngineCubicCapacityNumber

- **Field API Name:** `ssot__EngineCubicCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The engine capacity for the vehicle.

### EngineName

- **Field API Name:** `ssot__EngineName__c`
- **Data Type:** TEXT
- **Description:** The engine used in the vehicle.

### ExtraUrbanFuelEconomyNumber

- **Field API Name:** `ssot__ExtraUrbanFuelEconomyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel consumption in the country roads and motorways driving environment.

### ExtraUrbanFuelEconomyUomId

- **Field API Name:** `ssot__ExtraUrbanFuelEconomyUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of fuel consumption in the country roads and motorways driving environment.

### FuelEfficiencyClassText

- **Field API Name:** `ssot__FuelEfficiencyClassText__c`
- **Data Type:** TEXT
- **Description:** The fuel efficiency class of the vehicle.

### FuelTankCapacityNumber

- **Field API Name:** `ssot__FuelTankCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel tank capacity of the vehicle.

### FuelTankCapacityUomId

- **Field API Name:** `ssot__FuelTankCapacityUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of fuel tank capacity of the vehicle.

### FuelType

- **Field API Name:** `ssot__FuelType__c`
- **Data Type:** TEXT
- **Description:** The power source used in the vehicle.

### GeoCountry

- **Field API Name:** `ssot__GeoCountry__c`
- **Data Type:** TEXT
- **Description:** The country associated with the vehicle definition.

### HeightNumber

- **Field API Name:** `ssot__HeightNumber__c`
- **Data Type:** DOUBLE
- **Description:** The height of the vehicle.

### HeightUomId

- **Field API Name:** `ssot__HeightUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the height of the vehicle.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VehicleDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LengthNumber

- **Field API Name:** `ssot__LengthNumber__c`
- **Data Type:** DOUBLE
- **Description:** The length of the vehicle.

### LengthUomId

- **Field API Name:** `ssot__LengthUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the length of the vehicle.

### MainBatteryTypeText

- **Field API Name:** `ssot__MainBatteryTypeText__c`
- **Data Type:** TEXT
- **Description:** The type of main battery used in the vehicle.

### MaximumBatteryRangeNumber

- **Field API Name:** `ssot__MaximumBatteryRangeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The distance a vehicle can run with the available battery capacity.

### MaximumBatteryRangeUomId

- **Field API Name:** `ssot__MaximumBatteryRangeUomId__c`
- **Data Type:** TEXT
- **Description:** the UOM of the distance a vehicle can run with the available battery capacity.

### MaximumGrossWeightNumber

- **Field API Name:** `ssot__MaximumGrossWeightNumber__c`
- **Data Type:** DOUBLE
- **Description:** The weight of the vehicle with the maximum payload that it can carry.

### MaximumGrossWeightUomId

- **Field API Name:** `ssot__MaximumGrossWeightUomId__c`
- **Data Type:** TEXT
- **Description:** TheUOM of weight of the vehicle with the maximum payload that it can carry.

### MaximumTorqueNumber

- **Field API Name:** `ssot__MaximumTorqueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum torque of the vehicle.

### MaximumTorqueUomId

- **Field API Name:** `ssot__MaximumTorqueUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of maximum torque of the vehicle.

### MinimumBatteryRangeNumber

- **Field API Name:** `ssot__MinimumBatteryRangeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum range of the battery for the vehicle.

### MinimumBatteryRangeUomId

- **Field API Name:** `ssot__MinimumBatteryRangeUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of minimum range of the battery for the vehicle.

### ModelCode

- **Field API Name:** `ssot__ModelCode__c`
- **Data Type:** TEXT
- **Description:** The model code of the vehicle specification.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the vehicle definition record.

### NoxEmissionNumber

- **Field API Name:** `ssot__NoxEmissionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The amount of oxides of nitrogen that are emitted by the vehicle.

### NoxEmissionUomId

- **Field API Name:** `ssot__NoxEmissionUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the oxides of nitrogen that are emitted by the vehicle.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The model name associated with the vehicle.

### TopSpeedNumber

- **Field API Name:** `ssot__TopSpeedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The highest speed that the vehicle can achieve.

### TopSpeedUomId

- **Field API Name:** `ssot__TopSpeedUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of highest speed that the vehicle can achieve.

### TotalPowerNumber

- **Field API Name:** `ssot__TotalPowerNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum power that the vehicle can deliver.

### TotalPowerUomId

- **Field API Name:** `ssot__TotalPowerUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of maximum power that the vehicle can deliver.

### TransmissionType

- **Field API Name:** `ssot__TransmissionType__c`
- **Data Type:** TEXT
- **Description:** The transmission type of the vehicle.

### TrimTypeText

- **Field API Name:** `ssot__TrimTypeText__c`
- **Data Type:** TEXT
- **Description:** The trim type of the product.

### UrbanFuelEconomyNumber

- **Field API Name:** `ssot__UrbanFuelEconomyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel consumption in the city driving environment.

### UrbanFuelEconomyUomId

- **Field API Name:** `ssot__UrbanFuelEconomyUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the fuel consumption in the city driving environment.

### VariantName

- **Field API Name:** `ssot__VariantName__c`
- **Data Type:** TEXT
- **Description:** The variant name associated with the vehicle model.

### VehicleClassText

- **Field API Name:** `ssot__VehicleClassText__c`
- **Data Type:** TEXT
- **Description:** The classification of the vehicle.

### WheelBaseNumber

- **Field API Name:** `ssot__WheelBaseNumber__c`
- **Data Type:** DOUBLE
- **Description:** The wheelbase of the vehicle.

### WheelBaseUomId

- **Field API Name:** `ssot__WheelBaseUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the wheelbase of the vehicle.

### WidthNumber

- **Field API Name:** `ssot__WidthNumber__c`
- **Data Type:** DOUBLE
- **Description:** The width of the vehicle.

### WidthUomId

- **Field API Name:** `ssot__WidthUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the width of the vehicle.
