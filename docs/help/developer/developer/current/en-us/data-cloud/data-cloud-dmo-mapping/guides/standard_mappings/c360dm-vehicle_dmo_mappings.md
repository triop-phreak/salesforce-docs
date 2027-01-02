---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e10130ea38e0a869d386e126e51381b9f828df35ca4f9c17eb98595c2a4f6cd2
title: Vehicle DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-vehicle_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-vehicle_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9db4665a56e4a596713f8eed31fc1913b1d50ee9429d7119486a42d48807a481
products:
  - Data 360
---
# Vehicle DLO Mappings

The Vehicle object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Vehicle](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Vehicle_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Vehicle DMO Object
The Vehicle DLO is mapped to the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-vehicledmo-dmo.md).


![Mapping diagram for Vehicle DLO to Vehicle DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Vehicle_to_VehicleDmo_def_v3.svg '{"class": "image-lg"}')
* The Vehicle DLO field **AssetId** maps to the Vehicle DMO Object **AssetId** field.
* The Vehicle DLO field **AverageMarketValue** maps to the Vehicle DMO Object **AverageMarketValueAmount** field.
* The Vehicle DLO field **ChassisNumber** maps to the Vehicle DMO Object **ChassisNumber** field.
* The Vehicle DLO field **ConditionType** maps to the Vehicle DMO Object **ConditionType** field.
* The Vehicle DLO field **CurrentOwnerId** maps to the Vehicle DMO Object **CurrentOwnerId** field.
* The Vehicle DLO field **CylinderCount** maps to the Vehicle DMO Object **CylinderCount** field.
* The Vehicle DLO field **DataSourceObject** maps to the Vehicle DMO Object **DataSourceObjectId** field.
* The Vehicle DLO field **DataSource** maps to the Vehicle DMO Object **DataSourceId** field.
* The Vehicle DLO field **EngineNumber** maps to the Vehicle DMO Object **EngineNumber** field.
* The Vehicle DLO field **ExteriorColor** maps to the Vehicle DMO Object **ExteriorColorText** field.
* The Vehicle DLO field **GearBoxType** maps to the Vehicle DMO Object **GearBoxTypeText** field.
* The Vehicle DLO field **HeadUnitSecurityCode** maps to the Vehicle DMO Object **HeadUnitSecurityCode** field.
* The Vehicle DLO field **HighestMarketValue** maps to the Vehicle DMO Object **HighestMarketValueAmount** field.
* The Vehicle DLO field **Id** maps to the Vehicle DMO Object **Id** field.
* The Vehicle DLO field **Id** maps to the Vehicle DMO Object **LocationStateProvinceId** field.
* The Vehicle DLO field **IgnitionKeyCode** maps to the Vehicle DMO Object **IgnitionKeyCode** field.
* The Vehicle DLO field **InteriorColor** maps to the Vehicle DMO Object **InteriorColorText** field.
* The Vehicle DLO field **IsRecallOpen** maps to the Vehicle DMO Object **IsRecallOpen** field.
* The Vehicle DLO field **IsTelematicsServiceActive** maps to the Vehicle DMO Object **IsTelematicsServiceActive** field.
* The Vehicle DLO field **LastOdometerReading** maps to the Vehicle DMO Object **LastOdometerReadingNumber** field.
* The Vehicle DLO field **LastServiceDate** maps to the Vehicle DMO Object **LastServiceDate** field.
* The Vehicle DLO field **LatestResidualValue** maps to the Vehicle DMO Object **LatestResidualAmount** field.
* The Vehicle DLO field **LatestResidualValueDate** maps to the Vehicle DMO Object **ResidualAmountCalculationDate** field.
* The Vehicle DLO field **LowestMarketValue** maps to the Vehicle DMO Object **LowestMarketValueAmount** field.
* The Vehicle DLO field **ManufacturedDate** maps to the Vehicle DMO Object **ManufacturedDate** field.
* The Vehicle DLO field **ManufacturerWarrantyEndDate** maps to the Vehicle DMO Object **ManufacturerWarrantyEndDate** field.
* The Vehicle DLO field **ManufacturerWarrantyStartDt** maps to the Vehicle DMO Object **ManufacturerWarrantyStartDate** field.
* The Vehicle DLO field **ManufacturingBatchNumber** maps to the Vehicle DMO Object **ManufacturingBatchNumber** field.
* The Vehicle DLO field **ManufacturingPlantName** maps to the Vehicle DMO Object **ManufacturingPlantName** field.
* The Vehicle DLO field **MarketPriceDate** maps to the Vehicle DMO Object **MarketPriceDate** field.
* The Vehicle DLO field **MarketPriceSource** maps to the Vehicle DMO Object **MarketPriceSource** field.
* The Vehicle DLO field **MarketPrice** maps to the Vehicle DMO Object **MarketPrice** field.
* The Vehicle DLO field **Name** maps to the Vehicle DMO Object **NameInterfaceField** field.
* The Vehicle DLO field **OdometerReadingDate** maps to the Vehicle DMO Object **OdometerReadingDate** field.
* The Vehicle DLO field **OdometerStatus** maps to the Vehicle DMO Object **OdometerStatus** field.
* The Vehicle DLO field **RegistrationValidityDate** maps to the Vehicle DMO Object **RegistrationValidityDate** field.
* The Vehicle DLO field **Status** maps to the Vehicle DMO Object **Status** field.
* The Vehicle DLO field **SteeringType** maps to the Vehicle DMO Object **SteeringTypeText** field.
* The Vehicle DLO field **UpholsteryColor** maps to the Vehicle DMO Object **UpholsteryColorName** field.
* The Vehicle DLO field **UpholsteryType** maps to the Vehicle DMO Object **UpholsteryTypeName** field.
* The Vehicle DLO field **VehicleDefinitionId** maps to the Vehicle DMO Object **VehicleDefinitionId** field.
* The Vehicle DLO field **VehicleIdentificationNumber** maps to the Vehicle DMO Object **VehicleIdentificationNumber** field.
* The Vehicle DLO field **VehicleRegistrationNumber** maps to the Vehicle DMO Object **RegistrationNumber** field.

## Mappings to the StateProvince DMO Object
The Vehicle DLO is mapped to the [StateProvince DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-stateprovincedmo-dmo.md).


![Mapping diagram for Vehicle DLO to StateProvince DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Vehicle_to_StateProvinceDmo_def_v3.svg '{"class": "image-lg"}')
* The Vehicle DLO field **Id** maps to the StateProvince DMO Object **Id** field.
* The Vehicle DLO field **LocationState** maps to the StateProvince DMO Object **ProvinceStateCode** field.
