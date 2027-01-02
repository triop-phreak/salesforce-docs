---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d47a82a9a21046a1691c7511ad5428ec750d98c399e97f9b5ba4b98cceb1336
title: Stationary Asset Carbon Footprint DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stationaryassetcarbonfootprintdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetcarbonfootprintdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c82668ddc8b2887b6c5e170d87e813f3dcc3169b97e56773f529752aadbe0bd3
products:
  - Data 360
---
# Stationary Asset Carbon Footprint DMO

## Object Properties

**Object API Name:** `ssot__StationaryAssetCarbonFootprint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **RgnlBldgEnergyIntensityId** has a FOREIGNKEY relationship with the [Building Energy Intensity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buildingenergyintensitydmo-dmo.md) `Id` field.
- **OccupiedFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **BuildingEnergyIntensityId** has a FOREIGNKEY relationship with the [Building Energy Intensity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buildingenergyintensitydmo-dmo.md) `Id` field.
- **AnnualEmssnInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.
- **TotalFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PrevYrAnnlCarbonFootprintId** has a FOREIGNKEY relationship with the [Stationary Asset Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetcarbonfootprintdmo-dmo.md) `Id` field.


## Fields

- [AllocatedRenewableEnergyInKwhNbr](#allocatedrenewableenergyinkwhnbr)
- [AllocationStatus](#allocationstatus)
- [AnnualEmssnInventoryId](#annualemssninventoryid)
- [AuditApprovalStatus](#auditapprovalstatus)
- [AvgDataCenterPueNbr](#avgdatacenterpuenbr)
- [AvgMonthlyElectrCnsmpInKwhNbr](#avgmonthlyelectrcnsmpinkwhnbr)
- [BuildingEnergyIntensityId](#buildingenergyintensityid)
- [CarbonInventoryRecordCount](#carboninventoryrecordcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsInKgNbr](#ch4emissionsinkgnbr)
- [Co2EmissionsInKgNbr](#co2emissionsinkgnbr)
- [DataCtrItDieselCnsmpIntensityNbr](#datactritdieselcnsmpintensitynbr)
- [DataGapStatus](#datagapstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ElectricityIntensityVarPct](#electricityintensityvarpct)
- [EndDate](#enddate)
- [EnrgyCnsmpIntensityInKbtuM2Nbr](#enrgycnsmpintensityinkbtum2nbr)
- [EnrgyCnsmpIntensityInKbtuSqftNbr](#enrgycnsmpintensityinkbtusqftnbr)
- [EnrgyCnsmpIntensityInKwhM2Nbr](#enrgycnsmpintensityinkwhm2nbr)
- [EnrgyCnsmpIntensityInKwhSqftNbr](#enrgycnsmpintensityinkwhsqftnbr)
- [EnrgyIntensityVariancePct](#enrgyintensityvariancepct)
- [FootprintStage](#footprintstage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLocked](#isrecordlocked)
- [IsRecordLockedInternal](#isrecordlockedinternal)
- [KQ_AnnualEmssnInventoryId](#kq_annualemssninventoryid)
- [KQ_BuildingEnergyIntensityId](#kq_buildingenergyintensityid)
- [KQ_Id](#kq_id)
- [KQ_OccupiedFloorAreaUnitId](#kq_occupiedfloorareaunitid)
- [KQ_PrevYrAnnlCarbonFootprintId](#kq_prevyrannlcarbonfootprintid)
- [KQ_RgnlBldgEnergyIntensityId](#kq_rgnlbldgenergyintensityid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [KQ_TotalFloorAreaUnitId](#kq_totalfloorareaunitid)
- [LocBasedElectrFromBiomassInKwhNbr](#locbasedelectrfrombiomassinkwhnbr)
- [LocBasedElectrFromCoalInKwhNbr](#locbasedelectrfromcoalinkwhnbr)
- [LocBasedElectrFromGasInKwhNbr](#locbasedelectrfromgasinkwhnbr)
- [LocBasedElectrFromHydroInKwhNbr](#locbasedelectrfromhydroinkwhnbr)
- [LocBasedElectrFromNuclearInKwhNbr](#locbasedelectrfromnuclearinkwhnbr)
- [LocBasedElectrFromOilInKwhNbr](#locbasedelectrfromoilinkwhnbr)
- [LocBasedElectrFromSolarInKwhNbr](#locbasedelectrfromsolarinkwhnbr)
- [LocBasedElectrFromWindInKwhNbr](#locbasedelectrfromwindinkwhnbr)
- [LocBasedElectrFrOthrFuelInKwhNbr](#locbasedelectrfrothrfuelinkwhnbr)
- [LocBsdElectrFrGeothermalInKwhNbr](#locbsdelectrfrgeothermalinkwhnbr)
- [LocBsdElectrOthrFossilFuelKwhNbr](#locbsdelectrothrfossilfuelkwhnbr)
- [MaxVarianceAboveAvgElectrCnsmp](#maxvarianceaboveavgelectrcnsmp)
- [MaxVarianceBelowAvgElectrCnsmp](#maxvariancebelowavgelectrcnsmp)
- [MktBsdElectrFrBiomassInKwhNbr](#mktbsdelectrfrbiomassinkwhnbr)
- [MktBsdElectrFrFromCoalInKwhNbr](#mktbsdelectrfrfromcoalinkwhnbr)
- [MktBsdElectrFrGasInKwhNbr](#mktbsdelectrfrgasinkwhnbr)
- [MktBsdElectrFrGeothermalInKwhNbr](#mktbsdelectrfrgeothermalinkwhnbr)
- [MktBsdElectrFrHydroInKwhNbr](#mktbsdelectrfrhydroinkwhnbr)
- [MktBsdElectrFrNuclearInKwhNbr](#mktbsdelectrfrnuclearinkwhnbr)
- [MktBsdElectrFrOilInKwhNbr](#mktbsdelectrfroilinkwhnbr)
- [MktBsdElectrFrOthrFuelInKwhNbr](#mktbsdelectrfrothrfuelinkwhnbr)
- [MktBsdElectrFrSolarInKwhNbr](#mktbsdelectrfrsolarinkwhnbr)
- [MktBsdElectrFrWindInKwhNbr](#mktbsdelectrfrwindinkwhnbr)
- [MktBsdElectrOthrFossilFuelKwhNbr](#mktbsdelectrothrfossilfuelkwhnbr)
- [N2oEmissionsInKgNbr](#n2oemissionsinkgnbr)
- [Name](#name)
- [OccupiedFloorAreaNumber](#occupiedfloorareanumber)
- [OccupiedFloorAreaUnitId](#occupiedfloorareaunitid)
- [PrevYrAnnlCarbonFootprintId](#prevyrannlcarbonfootprintid)
- [PrevYrDataCenterPueNumber](#prevyrdatacenterpuenumber)
- [PrevYrEnrgyIntensityKbtuM2Nbr](#prevyrenrgyintensitykbtum2nbr)
- [PrevYrEnrgyIntensityKbtuSqftNbr](#prevyrenrgyintensitykbtusqftnbr)
- [PrevYrEnrgyIntensityKwhM2Nbr](#prevyrenrgyintensitykwhm2nbr)
- [PrevYrEnrgyIntensityKwhSqftNbr](#prevyrenrgyintensitykwhsqftnbr)
- [ReportingDate](#reportingdate)
- [ReportingYear](#reportingyear)
- [ReportingYearType](#reportingyeartype)
- [RgnlBldgEnergyIntensityId](#rgnlbldgenergyintensityid)
- [RgnlElectrCnsmpIntensityNbr](#rgnlelectrcnsmpintensitynbr)
- [RgnlEnrgyCnsmpIntensityNbr](#rgnlenrgycnsmpintensitynbr)
- [Scope3EmssnDnstrmLsdAstNbr](#scope3emssndnstrmlsdastnbr)
- [Scp3EmssnCptlGoodsNbr](#scp3emssncptlgoodsnbr)
- [Scp3EmssnEmpCommuteNbr](#scp3emssnempcommutenbr)
- [Scp3EmssnFranchisesNbr](#scp3emssnfranchisesnbr)
- [Scp3EmssnInvestmentsNbr](#scp3emssninvestmentsnbr)
- [Scp3EmssnProcSoldPrdctNbr](#scp3emssnprocsoldprdctnbr)
- [Scp3EmssnPurchGoodsSrvcsNbr](#scp3emssnpurchgoodssrvcsnbr)
- [Scp3EmssnUpstrmLsdAstNbr](#scp3emssnupstrmlsdastnbr)
- [Scp3EmssnUseOfSoldPrdctNbr](#scp3emssnuseofsoldprdctnbr)
- [Scp3EmssnWstGenInOperNbr](#scp3emssnwstgeninopernbr)
- [Scp3EndLifeTreatSoldPrdctNbr](#scp3endlifetreatsoldprdctnbr)
- [Scp3FuelEnrgyRelaActvNbr](#scp3fuelenrgyrelaactvnbr)
- [Scp3MktEmssnFuelEnrgyNbr](#scp3mktemssnfuelenrgynbr)
- [Scp3UncategorizedEmssnNbr](#scp3uncategorizedemssnnbr)
- [StartDate](#startdate)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [SuplScope1EmissionsNumber](#suplscope1emissionsnumber)
- [SuplScope2LocBasedEmssnNumber](#suplscope2locbasedemssnnumber)
- [SuplScope2MarketBasedEmssnNumber](#suplscope2marketbasedemssnnumber)
- [SuplScope3DnstrmEmissionsNumber](#suplscope3dnstrmemissionsnumber)
- [SuplScope3UpstrmEmissionsNumber](#suplscope3upstrmemissionsnumber)
- [TotalFloorAreaNumber](#totalfloorareanumber)
- [TotalFloorAreaUnitId](#totalfloorareaunitid)
- [TotalRenewableEnergyInKwhNbr](#totalrenewableenergyinkwhnbr)
- [TotalRenewableEnergyPct](#totalrenewableenergypct)
- [TotalScp3DnstrmEmissionsNbr](#totalscp3dnstrmemissionsnbr)
- [TotalScp3UpstrmEmissionsNbr](#totalscp3upstrmemissionsnbr)
- [TotBldgIndirectEnrgyCnsmpInMwhNbr](#totbldgindirectenrgycnsmpinmwhnbr)
- [TotEnergyConsumptionInGjNbr](#totenergyconsumptioningjnbr)
- [TotEnergyConsumptionInKwhNbr](#totenergyconsumptioninkwhnbr)
- [TotEnergyConsumptionInMwhNbr](#totenergyconsumptioninmwhnbr)
- [TotRnwlEnrgyExclHydroInKwhNbr](#totrnwlenrgyexclhydroinkwhnbr)
- [TotRnwlEnrgyExclHydroPct](#totrnwlenrgyexclhydropct)
- [TotScope1EmissionsInTco2eNbr](#totscope1emissionsintco2enbr)
- [TotScope2LocBasedEmissionsNbr](#totscope2locbasedemissionsnbr)
- [TotScope2MktBasedEmissionsNbr](#totscope2mktbasedemissionsnbr)
- [YearOverYearPueVariancePct](#yearoveryearpuevariancepct)

### AllocatedRenewableEnergyInKwhNbr

- **Field API Name:** `AllocatedRenewableEnergyInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total renewable energy allocated to this carbon footprint record.

### AllocationStatus

- **Field API Name:** `ssot__AllocationStatus__c`
- **Data Type:** TEXT
- **Description:** The allocation status of renewable energy for this carbon footprint record.

### AnnualEmssnInventoryId

- **Field API Name:** `ssot__AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** The emissions inventory record for a particular year that's related to the stationary asset carbon footprint record.

### AuditApprovalStatus

- **Field API Name:** `ssot__AuditApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The status of audit approval of this carbon footprint record.

### AvgDataCenterPueNbr

- **Field API Name:** `AvgDataCenterPueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The average power usage effectiveness of the data center that’s calculated based on all the associated energy use records. This is calculated by dividing the data center’s total electricity consumption value by the computing equipment’s total value.

### AvgMonthlyElectrCnsmpInKwhNbr

- **Field API Name:** `AvgMonthlyElectrCnsmpInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The average monthly-normalized electricity consumption in kWh. This value is calculated based on the electricity consumption values across all stationary asset energy use records associated with this carbon footprint record.

### BuildingEnergyIntensityId

- **Field API Name:** `ssot__BuildingEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** The building energy intensity record that can be used to fill energy consumption data gaps.

### CarbonInventoryRecordCount

- **Field API Name:** `CarbonInventoryRecordCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of energy use records associated with this carbon footprint record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4EmissionsInKgNbr

- **Field API Name:** `Ch4EmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions that are calculated for this energy use record.

### Co2EmissionsInKgNbr

- **Field API Name:** `Co2EmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions that are calculated for this energy use record.

### DataCtrItDieselCnsmpIntensityNbr

- **Field API Name:** `DataCtrItDieselCnsmpIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** The diesel consumption intensity of the data center’s computing equipment.

### DataGapStatus

- **Field API Name:** `ssot__DataGapStatus__c`
- **Data Type:** TEXT
- **Description:** The status of filling the energy consumption data gaps for this carbon footprint record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ElectricityIntensityVarPct

- **Field API Name:** `ElectricityIntensityVarPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage difference between the regional electricity consumption intensity of the carbon footprint and the electricity consumption intensity of the associated carbon footprint item.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this carbon footprint record are valid.

### EnrgyCnsmpIntensityInKbtuM2Nbr

- **Field API Name:** `EnrgyCnsmpIntensityInKbtuM2Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of all the associated energy use records in kBtu per square meter.

### EnrgyCnsmpIntensityInKbtuSqftNbr

- **Field API Name:** `EnrgyCnsmpIntensityInKbtuSqftNbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of all the associated energy use records in kBtu per square foot.

### EnrgyCnsmpIntensityInKwhM2Nbr

- **Field API Name:** `EnrgyCnsmpIntensityInKwhM2Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of all the associated energy use records in kWh per square meter.

### EnrgyCnsmpIntensityInKwhSqftNbr

- **Field API Name:** `EnrgyCnsmpIntensityInKwhSqftNbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of all the associated energy use records in kWh per square foot.

### EnrgyIntensityVariancePct

- **Field API Name:** `EnrgyIntensityVariancePct__c`
- **Data Type:** PERCENT
- **Description:** The percentage difference between the electricity consumption intensity and the regional electricity consumption intensity of the carbon footprint

### FootprintStage

- **Field API Name:** `ssot__FootprintStage__c`
- **Data Type:** TEXT
- **Description:** The workflow stage for this carbon footprint record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the stationary asset carbon footprint record and the associated energy use records are locked for editing.

### IsRecordLockedInternal

- **Field API Name:** `IsRecordLockedInternal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates internally whether the stationary asset carbon footprint record and the associated energy use records are locked for editing.

### KQ_AnnualEmssnInventoryId

- **Field API Name:** `KQ_AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AnnualEmssnInventoryId

### KQ_BuildingEnergyIntensityId

- **Field API Name:** `KQ_BuildingEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuildingEnergyIntensityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OccupiedFloorAreaUnitId

- **Field API Name:** `KQ_OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupiedFloorAreaUnitId

### KQ_PrevYrAnnlCarbonFootprintId

- **Field API Name:** `KQ_PrevYrAnnlCarbonFootprintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrevYrAnnlCarbonFootprintId

### KQ_RgnlBldgEnergyIntensityId

- **Field API Name:** `KQ_RgnlBldgEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RgnlBldgEnergyIntensityId

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### KQ_TotalFloorAreaUnitId

- **Field API Name:** `KQ_TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TotalFloorAreaUnitId

### LocBasedElectrFromBiomassInKwhNbr

- **Field API Name:** `LocBasedElectrFromBiomassInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from biomass for all the associated energy use records

### LocBasedElectrFromCoalInKwhNbr

- **Field API Name:** `LocBasedElectrFromCoalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from coal for all the associated energy use records

### LocBasedElectrFromGasInKwhNbr

- **Field API Name:** `LocBasedElectrFromGasInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from gas for all the associated energy use records

### LocBasedElectrFromHydroInKwhNbr

- **Field API Name:** `LocBasedElectrFromHydroInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from hydroelectric energy sources for all the associated energy use records

### LocBasedElectrFromNuclearInKwhNbr

- **Field API Name:** `LocBasedElectrFromNuclearInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from nuclear power for all the associated energy use records

### LocBasedElectrFromOilInKwhNbr

- **Field API Name:** `LocBasedElectrFromOilInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from oil for all the associated energy use records

### LocBasedElectrFromSolarInKwhNbr

- **Field API Name:** `LocBasedElectrFromSolarInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from solar photovoltaic energy sources for all the associated energy use records

### LocBasedElectrFromWindInKwhNbr

- **Field API Name:** `LocBasedElectrFromWindInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from wind for all the associated energy use records

### LocBasedElectrFrOthrFuelInKwhNbr

- **Field API Name:** `LocBasedElectrFrOthrFuelInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fuel energy sources for all the associated energy use records

### LocBsdElectrFrGeothermalInKwhNbr

- **Field API Name:** `LocBsdElectrFrGeothermalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from geothermal energy sources for all the associated energy use records

### LocBsdElectrOthrFossilFuelKwhNbr

- **Field API Name:** `LocBsdElectrOthrFossilFuelKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fossil fuel energy sources for all the associated energy use records

### MaxVarianceAboveAvgElectrCnsmp

- **Field API Name:** `MaxVarianceAboveAvgElectrCnsmp__c`
- **Data Type:** PERCENT
- **Description:** The difference between the highest normalized monthly electricity consumption and the average monthly electricity consumption of all the associated energy use records

### MaxVarianceBelowAvgElectrCnsmp

- **Field API Name:** `MaxVarianceBelowAvgElectrCnsmp__c`
- **Data Type:** PERCENT
- **Description:** The difference between the lowest normalized monthly electricity consumption and the average monthly electricity consumption of all the associated energy use records

### MktBsdElectrFrBiomassInKwhNbr

- **Field API Name:** `MktBsdElectrFrBiomassInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from biomass for all the associated energy use records

### MktBsdElectrFrFromCoalInKwhNbr

- **Field API Name:** `MktBsdElectrFrFromCoalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from coal for all the associated energy use records

### MktBsdElectrFrGasInKwhNbr

- **Field API Name:** `MktBsdElectrFrGasInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from gas for all the associated energy use records

### MktBsdElectrFrGeothermalInKwhNbr

- **Field API Name:** `MktBsdElectrFrGeothermalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from geothermal energy sources for all the associated energy use records

### MktBsdElectrFrHydroInKwhNbr

- **Field API Name:** `MktBsdElectrFrHydroInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from hydroelectric energy sources for all the associated energy use records

### MktBsdElectrFrNuclearInKwhNbr

- **Field API Name:** `MktBsdElectrFrNuclearInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from nuclear power for all the associated energy use records

### MktBsdElectrFrOilInKwhNbr

- **Field API Name:** `MktBsdElectrFrOilInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from oil for all the associated energy use records

### MktBsdElectrFrOthrFuelInKwhNbr

- **Field API Name:** `MktBsdElectrFrOthrFuelInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fuel energy sources for all the associated energy use records

### MktBsdElectrFrSolarInKwhNbr

- **Field API Name:** `MktBsdElectrFrSolarInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from solar photovoltaic energy sources for all the associated energy use records

### MktBsdElectrFrWindInKwhNbr

- **Field API Name:** `MktBsdElectrFrWindInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from wind for all the associated energy use records

### MktBsdElectrOthrFossilFuelKwhNbr

- **Field API Name:** `MktBsdElectrOthrFossilFuelKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fossil fuel energy sources for all the associated energy use records

### N2oEmissionsInKgNbr

- **Field API Name:** `N2oEmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions that are calculated for this energy use record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### OccupiedFloorAreaNumber

- **Field API Name:** `ssot__OccupiedFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value to override the occupied floor area of the associated stationary asset environmental source.

### OccupiedFloorAreaUnitId

- **Field API Name:** `ssot__OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the occupied floor area of the associated stationary asset environmental source.

### PrevYrAnnlCarbonFootprintId

- **Field API Name:** `ssot__PrevYrAnnlCarbonFootprintId__c`
- **Data Type:** TEXT
- **Description:** The previous year's carbon footprint record for the associated stationary asset environmental source.

### PrevYrDataCenterPueNumber

- **Field API Name:** `ssot__PrevYrDataCenterPueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The data center's power usage effectiveness for the previous year.

### PrevYrEnrgyIntensityKbtuM2Nbr

- **Field API Name:** `PrevYrEnrgyIntensityKbtuM2Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity for the previous year in kBtu per square meter.

### PrevYrEnrgyIntensityKbtuSqftNbr

- **Field API Name:** `PrevYrEnrgyIntensityKbtuSqftNbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity for the previous year in kBtu per square foot.

### PrevYrEnrgyIntensityKwhM2Nbr

- **Field API Name:** `PrevYrEnrgyIntensityKwhM2Nbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity for the previous year in kWh per square meter.

### PrevYrEnrgyIntensityKwhSqftNbr

- **Field API Name:** `PrevYrEnrgyIntensityKwhSqftNbr__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity for the previous year in kWh per square foot.

### ReportingDate

- **Field API Name:** `ssot__ReportingDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this carbon footprint record data is due to be sent to a reporting body.

### ReportingYear

- **Field API Name:** `ssot__ReportingYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this carbon footprint record data is due to be sent to a reporting body.

### ReportingYearType

- **Field API Name:** `ReportingYearType__c`
- **Data Type:** TEXT
- **Description:** The reporting year for which the stationary asset carbon footprint is calculated.

### RgnlBldgEnergyIntensityId

- **Field API Name:** `ssot__RgnlBldgEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** The building energy intensity record containing the standard building energy intensity data from a government source.

### RgnlElectrCnsmpIntensityNbr

- **Field API Name:** `RgnlElectrCnsmpIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total regional electricity consumption intensity from the associated regional building energy intensity record in kWh per square foot.

### RgnlEnrgyCnsmpIntensityNbr

- **Field API Name:** `RgnlEnrgyCnsmpIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total regional electricity consumption intensity from the associated regional building energy intensity record in kBtu per square foot.

### Scope3EmssnDnstrmLsdAstNbr

- **Field API Name:** `Scope3EmssnDnstrmLsdAstNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream leased assets that are included in category 13 of the related carbon footprint record or the override value.

### Scp3EmssnCptlGoodsNbr

- **Field API Name:** `Scp3EmssnCptlGoodsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of capital goods that are included in category 2 of the related carbon footprint record or the override value.

### Scp3EmssnEmpCommuteNbr

- **Field API Name:** `Scp3EmssnEmpCommuteNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the employee commute that's included in category 7 of the related carbon footprint record or the override values.

### Scp3EmssnFranchisesNbr

- **Field API Name:** `Scp3EmssnFranchisesNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the operation of franchises that are included in category 14 of the related carbon footprint record or the override value.

### Scp3EmssnInvestmentsNbr

- **Field API Name:** `Scp3EmssnInvestmentsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from investment that are included in category 15 of the related carbon footprint record or the override value.

### Scp3EmssnProcSoldPrdctNbr

- **Field API Name:** `Scp3EmssnProcSoldPrdctNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the processing of sold products that are included in category 10 of the related carbon footprint record or the override value.

### Scp3EmssnPurchGoodsSrvcsNbr

- **Field API Name:** `Scp3EmssnPurchGoodsSrvcsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions from the production of purchased goods and services that are ncluded in category 1 associated with the carbon footprint record or the relevant override value.

### Scp3EmssnUpstrmLsdAstNbr

- **Field API Name:** `Scp3EmssnUpstrmLsdAstNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the operation of upstream leased assets that are included in category 8 of the related carbon footprint record or the override value.

### Scp3EmssnUseOfSoldPrdctNbr

- **Field API Name:** `Scp3EmssnUseOfSoldPrdctNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the use of sold products and services that are included in category 11 of the related carbon footprint record or the override value.

### Scp3EmssnWstGenInOperNbr

- **Field API Name:** `Scp3EmssnWstGenInOperNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the treatment and disposal of generated waste that is included in category 5 of the related carbon footprint record or the override value.

### Scp3EndLifeTreatSoldPrdctNbr

- **Field API Name:** `Scp3EndLifeTreatSoldPrdctNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the end-of-life treatment of sold products that are included in category 12 of the related carbon footprint record or the override value.

### Scp3FuelEnrgyRelaActvNbr

- **Field API Name:** `Scp3FuelEnrgyRelaActvNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of fuel and energy that are included in category 3 of the related carbon footprint record or the override values.

### Scp3MktEmssnFuelEnrgyNbr

- **Field API Name:** `Scp3MktEmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 market-based emissions, measured in metric tons, from producing fuel and energy. These emissions are included in the category 3 of the related carbon footprint record or the override values.

### Scp3UncategorizedEmssnNbr

- **Field API Name:** `Scp3UncategorizedEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from uncategorized sources in the related carbon footprint record or the override value.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this carbon footprint record are valid.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with this carbon footprint record.

### SuplScope1EmissionsNumber

- **Field API Name:** `ssot__SuplScope1EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 1 emissions value that's added to the calculated total scope 1 emissions value.

### SuplScope2LocBasedEmssnNumber

- **Field API Name:** `ssot__SuplScope2LocBasedEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 location-based emissions value that's added to the calculated total scope 2 location-based emissions value.

### SuplScope2MarketBasedEmssnNumber

- **Field API Name:** `ssot__SuplScope2MarketBasedEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 market-based emissions value that's added to the calculated total scope 2 market-based emissions value.

### SuplScope3DnstrmEmissionsNumber

- **Field API Name:** `ssot__SuplScope3DnstrmEmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from downstream activities that's added to the calculated total scope 3 emissions value.

### SuplScope3UpstrmEmissionsNumber

- **Field API Name:** `ssot__SuplScope3UpstrmEmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from upstream activities that's added to the calculated total scope 3 emissions value.

### TotalFloorAreaNumber

- **Field API Name:** `ssot__TotalFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value to override the total floor area of the associated stationary asset environmental source.

### TotalFloorAreaUnitId

- **Field API Name:** `ssot__TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the total floor area of the associated stationary asset environmental source.

### TotalRenewableEnergyInKwhNbr

- **Field API Name:** `TotalRenewableEnergyInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total renewable energy in kWh that's calculated based on the market-based grid mix values and the allocated renewable energy value.

### TotalRenewableEnergyPct

- **Field API Name:** `TotalRenewableEnergyPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of total renewable energy out of the total electricity consumption.

### TotalScp3DnstrmEmissionsNbr

- **Field API Name:** `TotalScp3DnstrmEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream activities. This value is calculated based on the scope 3 downstream emission values and supplemental scope 3 downstream emission values of all the associated energy use records.

### TotalScp3UpstrmEmissionsNbr

- **Field API Name:** `TotalScp3UpstrmEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### TotBldgIndirectEnrgyCnsmpInMwhNbr

- **Field API Name:** `TotBldgIndirectEnrgyCnsmpInMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total consumption of energy generated from electricity

### TotEnergyConsumptionInGjNbr

- **Field API Name:** `TotEnergyConsumptionInGjNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total energy consumption from all the energy sources and associated energy use records converted from kWh to gigajoules.

### TotEnergyConsumptionInKwhNbr

- **Field API Name:** `TotEnergyConsumptionInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total energy consumption from all the energy sources and associated energy use records.

### TotEnergyConsumptionInMwhNbr

- **Field API Name:** `TotEnergyConsumptionInMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total energy consumption from all the energy sources and associated energy use records converted from kWh to MWh.

### TotRnwlEnrgyExclHydroInKwhNbr

- **Field API Name:** `TotRnwlEnrgyExclHydroInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total renewable energy excluding hydroelectric energy. This value is calculated based on the market-based grid mix values and allocated renewable energy values.

### TotRnwlEnrgyExclHydroPct

- **Field API Name:** `TotRnwlEnrgyExclHydroPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of total renewable energy excluding hydroelectric energy out of the total electricity consumption.

### TotScope1EmissionsInTco2eNbr

- **Field API Name:** `TotScope1EmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1 emissions from all the associated energy use records and supplemental emissions.

### TotScope2LocBasedEmissionsNbr

- **Field API Name:** `TotScope2LocBasedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that’s calculated based on the location-based data of grid emissions.

### TotScope2MktBasedEmissionsNbr

- **Field API Name:** `TotScope2MktBasedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that's calculated based on the utility-provided emissions data and allocated renewable energy.

### YearOverYearPueVariancePct

- **Field API Name:** `YearOverYearPueVariancePct__c`
- **Data Type:** PERCENT
- **Description:** The percentage difference of the data center’s power usage effectiveness in the current year’s carbon footprint and the previous year’s carbon footprint.
