---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd426d05c39edc8e62cdca85b7e52bd403583d31dc4fa67b8f298566f67f53f
title: Building Energy Intensity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buildingenergyintensitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buildingenergyintensitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32e4bca129c2793fddf941a7490e2112c79aeed9bd05d7e587519539f1df8d74
products:
  - Data 360
---
# Building Energy Intensity DMO

## Object Properties

**Object API Name:** `ssot__BuildingEnergyIntensity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuildingSizeCategoryId** has a FOREIGNKEY relationship with the [Bldg Size Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bldgsizecategorydmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [AnnlEnergyIntensityInKwhSqftQty](#annlenergyintensityinkwhsqftqty)
- [AnnualEnergyIntensityInKwhM2Qty](#annualenergyintensityinkwhm2qty)
- [AreSysGenEnrgyUseRecIncludedInd](#aresysgenenrgyuserecincludedind)
- [AveragingWindowEndDate](#averagingwindowenddate)
- [AveragingWindowStartDate](#averagingwindowstartdate)
- [AvgPowerUsageEffectivenessQty](#avgpowerusageeffectivenessqty)
- [BldgEnergyIntensityIdentifierTxt](#bldgenergyintensityidentifiertxt)
- [BldgEnrgyIntensityIndexTxt](#bldgenrgyintensityindextxt)
- [BuildingAssetType](#buildingassettype)
- [BuildingSizeCategoryId](#buildingsizecategoryid)
- [BuildingSizeTxt](#buildingsizetxt)
- [BusinessRegionTxt](#businessregiontxt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryTxt](#countrytxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceTxt](#emissionfactordatasourcetxt)
- [EmissionFactorUpdateYearTxt](#emissionfactorupdateyeartxt)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [IsRecordLockedInternalInd](#isrecordlockedinternalind)
- [KQ_BuildingSizeCategoryId](#kq_buildingsizecategoryid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [LastCalculatedDateTime](#lastcalculateddatetime)
- [MaximumBuildingSizeInM2Size](#maximumbuildingsizeinm2size)
- [MaximumBuildingSizeInSqftSize](#maximumbuildingsizeinsqftsize)
- [MinimumBuildingSizeInM2Size](#minimumbuildingsizeinm2size)
- [MinimumBuildingSizeInSqftSize](#minimumbuildingsizeinsqftsize)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [RegionalDivisionCd](#regionaldivisioncd)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)
- [StateTxt](#statetxt)

### AnnlEnergyIntensityInKwhSqftQty

- **Field API Name:** `AnnlEnergyIntensityInKwhSqftQty__c`
- **Data Type:** DOUBLE
- **Description:** The average energy consumption intensity for a year in kWh per square foot. The fuel-specific energy consumption intensities are stored in the associated building energy intensity value records.

### AnnualEnergyIntensityInKwhM2Qty

- **Field API Name:** `AnnualEnergyIntensityInKwhM2Qty__c`
- **Data Type:** DOUBLE
- **Description:** The average energy consumption intensity for a year in kWh per square meter. The fuel-specific energy consumption intensities are stored in the associated building energy intensity value records.

### AreSysGenEnrgyUseRecIncludedInd

- **Field API Name:** `AreSysGenEnrgyUseRecIncludedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether to include records created when filling data gaps (true) or not (false). Note: Including these records could result in inaccurate calculations. The default value is 'false'.

### AveragingWindowEndDate

- **Field API Name:** `AveragingWindowEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the energy use records are considered to calculate the building energy intensity.

### AveragingWindowStartDate

- **Field API Name:** `AveragingWindowStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the energy use records are considered to calculate the building energy intensity.

### AvgPowerUsageEffectivenessQty

- **Field API Name:** `AvgPowerUsageEffectivenessQty__c`
- **Data Type:** DOUBLE
- **Description:** The average Power Usage Effectiveness (PUE) ratio for the building, representing the ratio of total facility energy to IT equipment energy.

### BldgEnergyIntensityIdentifierTxt

- **Field API Name:** `BldgEnergyIntensityIdentifierTxt__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the building energy intensity record.

### BldgEnrgyIntensityIndexTxt

- **Field API Name:** `BldgEnrgyIntensityIndexTxt__c`
- **Data Type:** TEXT
- **Description:** The system-generated composite key used to uniquely identify a building energy intensity profile.

### BuildingAssetType

- **Field API Name:** `BuildingAssetType__c`
- **Data Type:** TEXT
- **Description:** The stationary asset type of the asset for which the building energy intensity is calculated.

### BuildingSizeCategoryId

- **Field API Name:** `BuildingSizeCategoryId__c`
- **Data Type:** TEXT
- **Description:** The building size category record for the stationary asset. You can add appropriate building size ranges by creating or editing building size category records. This is a relationship field.

### BuildingSizeTxt

- **Field API Name:** `BuildingSizeTxt__c`
- **Data Type:** TEXT
- **Description:** The size of the building associated with this energy intensity profile.

### BusinessRegionTxt

- **Field API Name:** `BusinessRegionTxt__c`
- **Data Type:** TEXT
- **Description:** The business region where this asset is located. Possible values are:

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryTxt

- **Field API Name:** `CountryTxt__c`
- **Data Type:** TEXT
- **Description:** The country where this asset is located. Possible values are:

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionFactorDataSourceTxt

- **Field API Name:** `EmissionFactorDataSourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYearTxt

- **Field API Name:** `EmissionFactorUpdateYearTxt__c`
- **Data Type:** TEXT
- **Description:** The year when the emissions factor reference data was last updated by a publishing authority. Possible values are:

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BuildingEnergyIntensity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the record is locked for editing. The default value is false.

### IsRecordLockedInternalInd

- **Field API Name:** `IsRecordLockedInternalInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the record is locked for editing.

### KQ_BuildingSizeCategoryId

- **Field API Name:** `KQ_BuildingSizeCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuildingSizeCategoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### LastCalculatedDateTime

- **Field API Name:** `LastCalculatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record was most recently calculated.

### MaximumBuildingSizeInM2Size

- **Field API Name:** `MaximumBuildingSizeInM2Size__c`
- **Data Type:** DOUBLE
- **Description:** The maximum size of the building in square meters. This value is used to calculate building energy intensity.

### MaximumBuildingSizeInSqftSize

- **Field API Name:** `MaximumBuildingSizeInSqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The maximum size of the building in square feet. This value is used to calculate building energy intensity.

### MinimumBuildingSizeInM2Size

- **Field API Name:** `MinimumBuildingSizeInM2Size__c`
- **Data Type:** DOUBLE
- **Description:** The minimum size of the building in square meters. This value is used to calculate building energy intensity.

### MinimumBuildingSizeInSqftSize

- **Field API Name:** `MinimumBuildingSizeInSqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The minimum size of the building in square meters. This value is used to calculate building energy intensity.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### RegionalDivisionCd

- **Field API Name:** `RegionalDivisionCd__c`
- **Data Type:** TEXT
- **Description:** The regional division for this building energy intensity record. Possible values are:

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the emissions factor record can be locked from dataset updates. The default value is

### StateTxt

- **Field API Name:** `StateTxt__c`
- **Data Type:** TEXT
- **Description:** The state where this asset is located.
