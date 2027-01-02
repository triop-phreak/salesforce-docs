---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a746bd74e4a50d4888e1f011342841b218f013bda567c44155562c430e362dd
title: Stationary Asset Water Footprint DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stnryassetwaterfootprintdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetwaterfootprintdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5965cf3915f004cadae385ad958f1aeb3a5ab4e46ec0ddf4e6babeab5b5d5ed
products:
  - Data 360
---
# Stationary Asset Water Footprint DMO

## Object Properties

**Object API Name:** `ssot__StnryAssetWaterFootprint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OccupiedFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **TotalFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **PreviousYearWaterFtprntId** has a FOREIGNKEY relationship with the [Stationary Asset Water Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetwaterfootprintdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnsmpIntsVariancePct](#cnsmpintsvariancepct)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DchgIntsVariancePct](#dchgintsvariancepct)
- [EmployeeCnsmpIntsInM3Nbr](#employeecnsmpintsinm3nbr)
- [EmployeeCount](#employeecount)
- [EmployeeDchgIntsInM3Nbr](#employeedchgintsinm3nbr)
- [EmployeeWdrwIntsInM3Nbr](#employeewdrwintsinm3nbr)
- [EndDate](#enddate)
- [ExtremeStressCnsmpPct](#extremestresscnsmppct)
- [ExtremeStressWdrwPct](#extremestresswdrwpct)
- [FlAreaCnsmpIntsInM3M2Size](#flareacnsmpintsinm3m2size)
- [FlAreaCnsmpIntsInM3SqftSize](#flareacnsmpintsinm3sqftsize)
- [FlAreaDchgIntsInM3M2Size](#flareadchgintsinm3m2size)
- [FlAreaDchgIntsInM3SqftSize](#flareadchgintsinm3sqftsize)
- [FlAreaWdrwIntsInM3M2Size](#flareawdrwintsinm3m2size)
- [FlAreaWdrwIntsInM3SqftSize](#flareawdrwintsinm3sqftsize)
- [FootprintStageName](#footprintstagename)
- [HighStressCnsmpPct](#highstresscnsmppct)
- [HighStressWdrwPct](#highstresswdrwpct)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLocked](#isrecordlocked)
- [IsRecordLockedInternal](#isrecordlockedinternal)
- [KQ_Id](#kq_id)
- [KQ_OccupiedFloorAreaUnitId](#kq_occupiedfloorareaunitid)
- [KQ_PreviousYearWaterFtprntId](#kq_previousyearwaterftprntid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [KQ_TotalFloorAreaUnitId](#kq_totalfloorareaunitid)
- [Name](#name)
- [OccupiedFloorAreaNumber](#occupiedfloorareanumber)
- [OccupiedFloorAreaUnitId](#occupiedfloorareaunitid)
- [PreviousYearWaterFtprntId](#previousyearwaterftprntid)
- [ProdtVolumeCnsmpIntsInM3Nbr](#prodtvolumecnsmpintsinm3nbr)
- [ProdtVolumeDchgIntsInM3Nbr](#prodtvolumedchgintsinm3nbr)
- [ProdtVolumeWdrwIntsInM3Nbr](#prodtvolumewdrwintsinm3nbr)
- [ReportingYear](#reportingyear)
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [TotalConsumptionInMlNbr](#totalconsumptioninmlnbr)
- [TotalCostAmt](#totalcostamt)
- [TotalDischargeInMlNbr](#totaldischargeinmlnbr)
- [TotalFloorAreaNumber](#totalfloorareanumber)
- [TotalFloorAreaUnitId](#totalfloorareaunitid)
- [TotalStorageDuringPreviousYearNbr](#totalstorageduringpreviousyearnbr)
- [TotalStorageInMlNumber](#totalstorageinmlnumber)
- [TotalUnitsManufacturedNumber](#totalunitsmanufacturednumber)
- [TotalWithdrawalInMlNbr](#totalwithdrawalinmlnbr)
- [WaterInventoryRecCount](#waterinventoryreccount)
- [WdrwIntsVariancePct](#wdrwintsvariancepct)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnsmpIntsVariancePct

- **Field API Name:** `CnsmpIntsVariancePct__c`
- **Data Type:** PERCENT
- **Description:** The percentage difference between the water consumption intensity and the previous year water consumption intensity of the water footprint.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DchgIntsVariancePct

- **Field API Name:** `DchgIntsVariancePct__c`
- **Data Type:** PERCENT
- **Description:** The percentage difference between the water discharge intensity and the previous year water discharge intensity of the water footprint.

### EmployeeCnsmpIntsInM3Nbr

- **Field API Name:** `EmployeeCnsmpIntsInM3Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's consumed by each employee.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of employees within the stnry asset water footprint.

### EmployeeDchgIntsInM3Nbr

- **Field API Name:** `EmployeeDchgIntsInM3Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's discharged by each employee.

### EmployeeWdrwIntsInM3Nbr

- **Field API Name:** `EmployeeWdrwIntsInM3Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's withdrawn by each employee.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the values of this stationary asset water activity becomes invalid.

### ExtremeStressCnsmpPct

- **Field API Name:** `ExtremeStressCnsmpPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of water consumption in the extremely high water stress region.

### ExtremeStressWdrwPct

- **Field API Name:** `ExtremeStressWdrwPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of water withdrawal in the extremely high water stress region.

### FlAreaCnsmpIntsInM3M2Size

- **Field API Name:** `FlAreaCnsmpIntsInM3M2Size__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's consumed per square meter (m2) by each floor.

### FlAreaCnsmpIntsInM3SqftSize

- **Field API Name:** `FlAreaCnsmpIntsInM3SqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's consumed per square feet (sqft) by each floor.

### FlAreaDchgIntsInM3M2Size

- **Field API Name:** `FlAreaDchgIntsInM3M2Size__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's discharged per square meter (m2) by each floor.

### FlAreaDchgIntsInM3SqftSize

- **Field API Name:** `FlAreaDchgIntsInM3SqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's consumed per square feet (sqft) by each floor.

### FlAreaWdrwIntsInM3M2Size

- **Field API Name:** `FlAreaWdrwIntsInM3M2Size__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's withdrawn per square meter (m2) by each floor.

### FlAreaWdrwIntsInM3SqftSize

- **Field API Name:** `FlAreaWdrwIntsInM3SqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's withdrawn per square feet (sqft) by each floor.

### FootprintStageName

- **Field API Name:** `ssot__FootprintStageName__c`
- **Data Type:** TEXT
- **Description:** The latest stage in this water footprint life cycle.

### HighStressCnsmpPct

- **Field API Name:** `HighStressCnsmpPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of water consumption in the high water stress region.

### HighStressWdrwPct

- **Field API Name:** `HighStressWdrwPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of water withdrawal in the high water stress region.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this StnryAssetWaterFootprint record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the stationary asset water footprint record and the associated carbon footprint record is locked for editing.

### IsRecordLockedInternal

- **Field API Name:** `IsRecordLockedInternal__c`
- **Data Type:** BOOLEAN
- **Description:** Internal field to indicate that the annual emissions inventory record and the associated carbon footprint records are locked for editing.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OccupiedFloorAreaUnitId

- **Field API Name:** `KQ_OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupiedFloorAreaUnitId

### KQ_PreviousYearWaterFtprntId

- **Field API Name:** `KQ_PreviousYearWaterFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreviousYearWaterFtprntId

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### KQ_TotalFloorAreaUnitId

- **Field API Name:** `KQ_TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TotalFloorAreaUnitId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the stationary asset water footprint.

### OccupiedFloorAreaNumber

- **Field API Name:** `ssot__OccupiedFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The building floor area occupied by your organization.

### OccupiedFloorAreaUnitId

- **Field API Name:** `ssot__OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the occupied floor area.

### PreviousYearWaterFtprntId

- **Field API Name:** `ssot__PreviousYearWaterFtprntId__c`
- **Data Type:** TEXT
- **Description:** The previous year water footprint that's used in calculating the variance of each water activity.

### ProdtVolumeCnsmpIntsInM3Nbr

- **Field API Name:** `ProdtVolumeCnsmpIntsInM3Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's consumed by each product.

### ProdtVolumeDchgIntsInM3Nbr

- **Field API Name:** `ProdtVolumeDchgIntsInM3Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's discharged by all the products.

### ProdtVolumeWdrwIntsInM3Nbr

- **Field API Name:** `ProdtVolumeWdrwIntsInM3Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The intensity that's calculated in cubic meter (m3) for the water that's withdrawn by all the products manufactured.

### ReportingYear

- **Field API Name:** `ssot__ReportingYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this water footprint record data is due to be sent to a reporting body.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the values of this stationary asset water activity becomes valid.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source associated with this water footprint.

### TotalConsumptionInMlNbr

- **Field API Name:** `TotalConsumptionInMlNbr__c`
- **Data Type:** DOUBLE
- **Description:** The water consumed by all the related water activities.

### TotalCostAmt

- **Field API Name:** `TotalCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total cost of this water activity.

### TotalDischargeInMlNbr

- **Field API Name:** `TotalDischargeInMlNbr__c`
- **Data Type:** DOUBLE
- **Description:** The water discharge by all the related water activities.

### TotalFloorAreaNumber

- **Field API Name:** `ssot__TotalFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total building floor area of your organization.

### TotalFloorAreaUnitId

- **Field API Name:** `ssot__TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the total floor area.

### TotalStorageDuringPreviousYearNbr

- **Field API Name:** `TotalStorageDuringPreviousYearNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total water stored during the previous year. This value is measured in cubic meter (m3).

### TotalStorageInMlNumber

- **Field API Name:** `ssot__TotalStorageInMlNumber__c`
- **Data Type:** DOUBLE
- **Description:** The water reserve available for all the related water activities.

### TotalUnitsManufacturedNumber

- **Field API Name:** `ssot__TotalUnitsManufacturedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total units manufactured number. Do not include currency symbols or commas.

### TotalWithdrawalInMlNbr

- **Field API Name:** `TotalWithdrawalInMlNbr__c`
- **Data Type:** DOUBLE
- **Description:** The water withdrawal from all the related water activities.

### WaterInventoryRecCount

- **Field API Name:** `WaterInventoryRecCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of energy use records associated with this water footprint record.

### WdrwIntsVariancePct

- **Field API Name:** `WdrwIntsVariancePct__c`
- **Data Type:** PERCENT
- **Description:** The percentage difference between the water withdrawal intensity and the previous year water withdrawal intensity of the water footprint.
