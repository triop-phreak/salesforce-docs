---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbfc3423aebce820387cbe89503bf4d28326bebe3d5ff1602e2eb9245ecd6956
title: Bldg Enrgy Intensity Val DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bldgenrgyintensityvaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bldgenrgyintensityvaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6908e52d3da2f6347db9d46942c01c11e4cf16af91ecfd55cb8ed528b231bffd
products:
  - Data 360
---
# Bldg Enrgy Intensity Val DMO

Represents the calculated average energy intensity for an individual fuel type across a set of buildings. Each record stores the fuel use intensity as a function of the floor area of the occupied space of that building.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BldgEnrgyIntensityVal_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuildingEnergyIntensityId** has a FOREIGNKEY relationship with the [Building Energy Intensity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buildingenergyintensitydmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [AnnualIntensityValueInKwhM2Qty](#annualintensityvalueinkwhm2qty)
- [AnnualIntensityValueInKwhSqftQty](#annualintensityvalueinkwhsqftqty)
- [BldgEnrgyIntensityValName](#bldgenrgyintensityvalname)
- [BuildingEnergyIntensityId](#buildingenergyintensityid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnergyUseRecordCount](#energyuserecordcount)
- [ExternalIdentifier](#externalidentifier)
- [FuelType](#fueltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [NumberOfDaysUsedForCalcCt](#numberofdaysusedforcalcct)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)

### AnnualIntensityValueInKwhM2Qty

- **Field API Name:** `AnnualIntensityValueInKwhM2Qty__c`
- **Data Type:** DOUBLE
- **Description:** The annual building energy consumption intensity of the fuel type, in kilowatt-hours per square meter (kWh/m²).

### AnnualIntensityValueInKwhSqftQty

- **Field API Name:** `AnnualIntensityValueInKwhSqftQty__c`
- **Data Type:** DOUBLE
- **Description:** The annual building energy consumption intensity of the fuel type, in kilowatt-hours per square foot (kWh/sqft).

### BldgEnrgyIntensityValName

- **Field API Name:** `BldgEnrgyIntensityValName__c`
- **Data Type:** TEXT
- **Description:** The name of the building energy intensity value record.

### BuildingEnergyIntensityId

- **Field API Name:** `BuildingEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** The building energy intensity record used to fill energy consumption data gaps.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnergyUseRecordCount

- **Field API Name:** `EnergyUseRecordCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of energy use records used to calculate the building energy intensity value.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier of the building energy intensity value record.

### FuelType

- **Field API Name:** `FuelType__c`
- **Data Type:** TEXT
- **Description:** The type of fuel associated with the building energy intensity value.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the building energy intensity value record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the building energy intensity value record is locked for editing.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NumberOfDaysUsedForCalcCt

- **Field API Name:** `NumberOfDaysUsedForCalcCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of days within the averaging window that contain energy use data and are used to calculate the building energy intensity.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record associated with the building energy intensity value record.

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the building energy intensity value record is protected from dataset updates.
