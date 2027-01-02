---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6ee460dd9a5d64aac20e5c9fc98ecb2a02b31f2a31f569c43f61980234572b7
title: Vehicle DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 991073e0b90732211c868d307e2012ef676d0a8655afa3abe3ac1f44da41fb2c
products:
  - Data 360
---
# Vehicle DMO

## Object Properties

**Object API Name:** `ssot__Vehicle__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RearTireSizeUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **RearRimSizeUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **FrontRimSizeUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **CurrentOwnerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OdometerReadingUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **FrontTireSizeUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [AverageMarketValueAmount](#averagemarketvalueamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChassisNumber](#chassisnumber)
- [ConditionType](#conditiontype)
- [CurrentOwnerId](#currentownerid)
- [CylinderCount](#cylindercount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngineNumber](#enginenumber)
- [ExteriorColorText](#exteriorcolortext)
- [FrontRimSizeNumber](#frontrimsizenumber)
- [FrontRimSizeUomId](#frontrimsizeuomid)
- [FrontTireSizeNumber](#fronttiresizenumber)
- [FrontTireSizeUomId](#fronttiresizeuomid)
- [GearBoxTypeText](#gearboxtypetext)
- [HeadUnitSecurityCode](#headunitsecuritycode)
- [HighestMarketValueAmount](#highestmarketvalueamount)
- [Id](#id)
- [IgnitionKeyCode](#ignitionkeycode)
- [InteriorColorText](#interiorcolortext)
- [InternalOrganizationId](#internalorganizationid)
- [InventoryCode](#inventorycode)
- [IsRecallOpen](#isrecallopen)
- [IsTelematicsServiceActive](#istelematicsserviceactive)
- [KQ_AssetId](#kq_assetid)
- [KQ_CurrentOwnerId](#kq_currentownerid)
- [KQ_FrontRimSizeUomId](#kq_frontrimsizeuomid)
- [KQ_FrontTireSizeUomId](#kq_fronttiresizeuomid)
- [KQ_Id](#kq_id)
- [KQ_OdometerReadingUomId](#kq_odometerreadinguomid)
- [KQ_RearRimSizeUomId](#kq_rearrimsizeuomid)
- [KQ_RearTireSizeUomId](#kq_reartiresizeuomid)
- [LastOdometerReadingNumber](#lastodometerreadingnumber)
- [LastServiceDate](#lastservicedate)
- [LatestResidualAmount](#latestresidualamount)
- [LocationName](#locationname)
- [LocationStateProvinceId](#locationstateprovinceid)
- [LowestMarketValueAmount](#lowestmarketvalueamount)
- [ManufacturedDate](#manufactureddate)
- [ManufacturerWarrantyEndDate](#manufacturerwarrantyenddate)
- [ManufacturerWarrantyStartDate](#manufacturerwarrantystartdate)
- [ManufacturingBatchNumber](#manufacturingbatchnumber)
- [ManufacturingPlantName](#manufacturingplantname)
- [MarketPrice](#marketprice)
- [MarketPriceDate](#marketpricedate)
- [MarketPriceSource](#marketpricesource)
- [Name](#name)
- [OdometerReadingDate](#odometerreadingdate)
- [OdometerReadingUomId](#odometerreadinguomid)
- [OdometerStatus](#odometerstatus)
- [RearRimSizeNumber](#rearrimsizenumber)
- [RearRimSizeUomId](#rearrimsizeuomid)
- [RearTireSizeNumber](#reartiresizenumber)
- [RearTireSizeUomId](#reartiresizeuomid)
- [RegistrationNumber](#registrationnumber)
- [RegistrationValidityDate](#registrationvaliditydate)
- [ResidualAmountCalculationDate](#residualamountcalculationdate)
- [Status](#status)
- [SteeringTypeText](#steeringtypetext)
- [UpholsteryColorName](#upholsterycolorname)
- [UpholsteryTypeName](#upholsterytypename)
- [VehicleDefinitionId](#vehicledefinitionid)
- [VehicleIdentificationNumber](#vehicleidentificationnumber)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset associated with the vehicle.

### AverageMarketValueAmount

- **Field API Name:** `ssot__AverageMarketValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The average market value of the vehicle.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChassisNumber

- **Field API Name:** `ssot__ChassisNumber__c`
- **Data Type:** TEXT
- **Description:** The chassis number that's  unique to the vehicle.

### ConditionType

- **Field API Name:** `ssot__ConditionType__c`
- **Data Type:** TEXT
- **Description:** The current status of the vehicle.

### CurrentOwnerId

- **Field API Name:** `ssot__CurrentOwnerId__c`
- **Data Type:** TEXT
- **Description:** The current owner of the vehicle.

### CylinderCount

- **Field API Name:** `ssot__CylinderCount__c`
- **Data Type:** TEXT
- **Description:** The number of cylinders in the engine of the vehicle.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngineNumber

- **Field API Name:** `ssot__EngineNumber__c`
- **Data Type:** TEXT
- **Description:** The unique engine number of the vehicle.

### ExteriorColorText

- **Field API Name:** `ssot__ExteriorColorText__c`
- **Data Type:** TEXT
- **Description:** The exterior color of the vehicle.

### FrontRimSizeNumber

- **Field API Name:** `ssot__FrontRimSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The rim size of the front wheel of the vehicle.

### FrontRimSizeUomId

- **Field API Name:** `ssot__FrontRimSizeUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the rim size of the front wheel of the vehicle.

### FrontTireSizeNumber

- **Field API Name:** `ssot__FrontTireSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The size of the front tire of the vehicle.

### FrontTireSizeUomId

- **Field API Name:** `ssot__FrontTireSizeUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the size of the front tire of the vehicle.

### GearBoxTypeText

- **Field API Name:** `ssot__GearBoxTypeText__c`
- **Data Type:** TEXT
- **Description:** The grear box type for the vehicle.

### HeadUnitSecurityCode

- **Field API Name:** `ssot__HeadUnitSecurityCode__c`
- **Data Type:** TEXT
- **Description:** The anti-theft code or security code that unlocks the head unit of a car. If the factory car stereo is stolen from the vehicle, the head unit becomes inoperable without this code.

### HighestMarketValueAmount

- **Field API Name:** `ssot__HighestMarketValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The highest market value of the vehicle.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Vehicle record. Maximum size is 15 characters.

### IgnitionKeyCode

- **Field API Name:** `ssot__IgnitionKeyCode__c`
- **Data Type:** TEXT
- **Description:** The unique code associated with a vehicle's ignition key that's  useful in case it's stolen or replaced.

### InteriorColorText

- **Field API Name:** `ssot__InteriorColorText__c`
- **Data Type:** TEXT
- **Description:** The interior color of the vehicle.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InventoryCode

- **Field API Name:** `ssot__InventoryCode__c`
- **Data Type:** TEXT
- **Description:** The unique code assigned to a vehicle at the dealership to keep track of the inventory.

### IsRecallOpen

- **Field API Name:** `ssot__IsRecallOpen__c`
- **Data Type:** TEXT
- **Description:** Whether a recall is required for the vehicle.

### IsTelematicsServiceActive

- **Field API Name:** `ssot__IsTelematicsServiceActive__c`
- **Data Type:** TEXT
- **Description:** Whether the vehicle has any subscription to Telematics Services or not. Telematics services collect key perfoormance data related to a vehicle.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_CurrentOwnerId

- **Field API Name:** `KQ_CurrentOwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CurrentOwnerId

### KQ_FrontRimSizeUomId

- **Field API Name:** `KQ_FrontRimSizeUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FrontRimSizeUomId

### KQ_FrontTireSizeUomId

- **Field API Name:** `KQ_FrontTireSizeUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FrontTireSizeUomId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OdometerReadingUomId

- **Field API Name:** `KQ_OdometerReadingUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OdometerReadingUomId

### KQ_RearRimSizeUomId

- **Field API Name:** `KQ_RearRimSizeUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RearRimSizeUomId

### KQ_RearTireSizeUomId

- **Field API Name:** `KQ_RearTireSizeUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RearTireSizeUomId

### LastOdometerReadingNumber

- **Field API Name:** `ssot__LastOdometerReadingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The last odometer reading that was recorded for the vehicle.

### LastServiceDate

- **Field API Name:** `ssot__LastServiceDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last service date.

### LatestResidualAmount

- **Field API Name:** `ssot__LatestResidualAmount__c`
- **Data Type:** DOUBLE
- **Description:** The residual value of the vehicle.

### LocationName

- **Field API Name:** `ssot__LocationName__c`
- **Data Type:** TEXT
- **Description:** The current location of the vehicle.

### LocationStateProvinceId

- **Field API Name:** `ssot__LocationStateProvinceId__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Vehicle record. Maximum size is 15 characters.

### LowestMarketValueAmount

- **Field API Name:** `ssot__LowestMarketValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The lowest market value of the vehicle.

### ManufacturedDate

- **Field API Name:** `ssot__ManufacturedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the manufactured date.

### ManufacturerWarrantyEndDate

- **Field API Name:** `ssot__ManufacturerWarrantyEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the manufacturer warranty end date.

### ManufacturerWarrantyStartDate

- **Field API Name:** `ssot__ManufacturerWarrantyStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the manufacturer warranty start date.

### ManufacturingBatchNumber

- **Field API Name:** `ssot__ManufacturingBatchNumber__c`
- **Data Type:** TEXT
- **Description:** The manufacturing batch number of the vehicle.

### ManufacturingPlantName

- **Field API Name:** `ssot__ManufacturingPlantName__c`
- **Data Type:** TEXT
- **Description:** The name of the manufacturing plant for the vehicle.

### MarketPrice

- **Field API Name:** `ssot__MarketPrice__c`
- **Data Type:** DOUBLE
- **Description:** The market price of the vehicle.

### MarketPriceDate

- **Field API Name:** `ssot__MarketPriceDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the market price date.

### MarketPriceSource

- **Field API Name:** `ssot__MarketPriceSource__c`
- **Data Type:** TEXT
- **Description:** The source for the market price of the vehicle.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the vehicle record.

### OdometerReadingDate

- **Field API Name:** `ssot__OdometerReadingDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the odometer reading date.

### OdometerReadingUomId

- **Field API Name:** `ssot__OdometerReadingUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure associated with the odometer reading.

### OdometerStatus

- **Field API Name:** `ssot__OdometerStatus__c`
- **Data Type:** TEXT
- **Description:** The condition of the odometer such as new, tampered, or replaced.

### RearRimSizeNumber

- **Field API Name:** `ssot__RearRimSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The rim size of the rear wheel of the vehicle.

### RearRimSizeUomId

- **Field API Name:** `ssot__RearRimSizeUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the rim size of the rear wheel of the vehicle.

### RearTireSizeNumber

- **Field API Name:** `ssot__RearTireSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The size of the rear tire of the vehicle.

### RearTireSizeUomId

- **Field API Name:** `ssot__RearTireSizeUomId__c`
- **Data Type:** TEXT
- **Description:** The UOM of the size of the rear tire of the vehicle.

### RegistrationNumber

- **Field API Name:** `ssot__RegistrationNumber__c`
- **Data Type:** TEXT
- **Description:** The registration number issued for the vehicle.

### RegistrationValidityDate

- **Field API Name:** `ssot__RegistrationValidityDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the registration validity date.

### ResidualAmountCalculationDate

- **Field API Name:** `ssot__ResidualAmountCalculationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the residual amount calculation date.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the vehicle.

### SteeringTypeText

- **Field API Name:** `ssot__SteeringTypeText__c`
- **Data Type:** TEXT
- **Description:** The steering type of the vehicle.

### UpholsteryColorName

- **Field API Name:** `ssot__UpholsteryColorName__c`
- **Data Type:** TEXT
- **Description:** The color of the upholstery of the vehicle.

### UpholsteryTypeName

- **Field API Name:** `ssot__UpholsteryTypeName__c`
- **Data Type:** TEXT
- **Description:** The type of upholstery material of the vehicle.

### VehicleDefinitionId

- **Field API Name:** `ssot__VehicleDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The vehicle specification associated with the vehicle.

### VehicleIdentificationNumber

- **Field API Name:** `ssot__VehicleIdentificationNumber__c`
- **Data Type:** TEXT
- **Description:** The number that uniquely identifies the vehicle.
