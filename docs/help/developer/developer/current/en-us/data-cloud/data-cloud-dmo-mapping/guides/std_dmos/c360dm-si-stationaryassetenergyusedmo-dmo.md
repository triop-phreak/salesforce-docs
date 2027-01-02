---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1133c0cc06c84dd34812260a9c054c66c99555d262b93c9ab42efcf83bfd835a
title: Stationary Asset Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stationaryassetenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c151433fc4b0c86460188b095a529b5bbb48d94b00df1efc3c48e4c32f8e248c
products:
  - Data 360
---
# Stationary Asset Energy Use DMO

## Object Properties

**Object API Name:** `ssot__StationaryAssetEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StnryAssetCrbnFtprntId** has a FOREIGNKEY relationship with the [Stationary Asset Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetcarbonfootprintdmo-dmo.md) `Id` field.
- **ReportedConsumptionId** has a FOREIGNKEY relationship with the [Reported Consumption DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-reportedconsumptiondmo-dmo.md) `Id` field.
- **RefrigerantEmssnFctrId** has a FOREIGNKEY relationship with the [Refrigerant Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-refrigerantemissionfactordmo-dmo.md) `Id` field.
- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **OccupiedFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **MktBsdElectriEmssnFctrId** has a FOREIGNKEY relationship with the [Electricity Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electricityemissionsfactorsetdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **TotalFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **StnryAssetEnvrSrcId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.
- **ElectrLifecyclEmssnFctrSetId** has a FOREIGNKEY relationship with the [Electr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.
- **OthrLifecyclEmssnFctrSetId** has a FOREIGNKEY relationship with the [Othr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AllocEnrgyAttrCrBiomassNbr](#allocenrgyattrcrbiomassnbr)
- [AllocEnrgyAttrCrGeothermalNbr](#allocenrgyattrcrgeothermalnbr)
- [AllocEnrgyAttrCrInKwhNbr](#allocenrgyattrcrinkwhnbr)
- [AllocEnrgyAttrCrSolarNbr](#allocenrgyattrcrsolarnbr)
- [AllocEnrgyAttrCrWindNbr](#allocenrgyattrcrwindnbr)
- [AllocRnwbleEnergyInKwhNumber](#allocrnwbleenergyinkwhnumber)
- [CalculationDetailTxt](#calculationdetailtxt)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsInKgNbr](#ch4emissionsinkgnbr)
- [Co2EmissionsInKgNbr](#co2emissionsinkgnbr)
- [CrbnEmssnScopeAlloc](#crbnemssnscopealloc)
- [DataGapFillingMethod](#datagapfillingmethod)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ElectricityEmissionFactorsId](#electricityemissionfactorsid)
- [ElectrLifecyclEmssnFctrSetId](#electrlifecyclemssnfctrsetid)
- [EndDate](#enddate)
- [FinalEnergyCnsmpNumber](#finalenergycnsmpnumber)
- [FuelCnsmpNumber](#fuelcnsmpnumber)
- [FuelCnsmpUnit](#fuelcnsmpunit)
- [FuelConsumptionInGigajouleNbr](#fuelconsumptioningigajoulenbr)
- [FuelConsumptionInKwhNbr](#fuelconsumptioninkwhnbr)
- [FuelConsumptionUnitRefId](#fuelconsumptionunitrefid)
- [FuelType](#fueltype)
- [FuelTypeRefId](#fueltyperefid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCompanyOwnedAsset](#iscompanyownedasset)
- [IsPueMonthlyRange](#ispuemonthlyrange)
- [IsRecordLocked](#isrecordlocked)
- [IsSystemGeneratedRecord](#issystemgeneratedrecord)
- [KQ_AccountId](#kq_accountid)
- [KQ_ElectrLifecyclEmssnFctrSetId](#kq_electrlifecyclemssnfctrsetid)
- [KQ_Id](#kq_id)
- [KQ_MktBsdElectriEmssnFctrId](#kq_mktbsdelectriemssnfctrid)
- [KQ_OccupiedFloorAreaUnitId](#kq_occupiedfloorareaunitid)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [KQ_OthrLifecyclEmssnFctrSetId](#kq_othrlifecyclemssnfctrsetid)
- [KQ_RefrigerantEmssnFctrId](#kq_refrigerantemssnfctrid)
- [KQ_ReportedConsumptionId](#kq_reportedconsumptionid)
- [KQ_StnryAssetCrbnFtprntId](#kq_stnryassetcrbnftprntid)
- [KQ_StnryAssetEnvrSrcId](#kq_stnryassetenvrsrcid)
- [KQ_TotalFloorAreaUnitId](#kq_totalfloorareaunitid)
- [LocBasedElectrFrBiomassInKwhNbr](#locbasedelectrfrbiomassinkwhnbr)
- [LocBasedElectrFrNuclearInKwhNbr](#locbasedelectrfrnuclearinkwhnbr)
- [LocBasedElectrFromCoalInKwhNbr](#locbasedelectrfromcoalinkwhnbr)
- [LocBasedElectrFromGasInKwhNbr](#locbasedelectrfromgasinkwhnbr)
- [LocBasedElectrFromHydroInKwhNbr](#locbasedelectrfromhydroinkwhnbr)
- [LocBasedElectrFromOilInKwhNbr](#locbasedelectrfromoilinkwhnbr)
- [LocBasedElectrFromSolarInKwhNbr](#locbasedelectrfromsolarinkwhnbr)
- [LocBasedElectrFromWindInKwhNbr](#locbasedelectrfromwindinkwhnbr)
- [LocBasedElectrFrOthrFuelInKwhNbr](#locbasedelectrfrothrfuelinkwhnbr)
- [LocBsdElectrFrGeothermalInKwhNbr](#locbsdelectrfrgeothermalinkwhnbr)
- [LocBsdElectrFrNonRenewablesKwhNbr](#locbsdelectrfrnonrenewableskwhnbr)
- [LocBsdElectrOthrFossilFuelKwhNbr](#locbsdelectrothrfossilfuelkwhnbr)
- [MktBasedElectrFrBiomassInKwhNbr](#mktbasedelectrfrbiomassinkwhnbr)
- [MktBasedElectrFrNuclearInKwhNbr](#mktbasedelectrfrnuclearinkwhnbr)
- [MktBasedElectrFromCoalInKwhNbr](#mktbasedelectrfromcoalinkwhnbr)
- [MktBasedElectrFromGasInKwhNbr](#mktbasedelectrfromgasinkwhnbr)
- [MktBasedElectrFromHydroInKwhNbr](#mktbasedelectrfromhydroinkwhnbr)
- [MktBasedElectrFromOilInKwhNbr](#mktbasedelectrfromoilinkwhnbr)
- [MktBasedElectrFromSolarInKwhNbr](#mktbasedelectrfromsolarinkwhnbr)
- [MktBasedElectrFromWindInKwhNbr](#mktbasedelectrfromwindinkwhnbr)
- [MktBasedElectrOthrFuelInKwhNbr](#mktbasedelectrothrfuelinkwhnbr)
- [MktBsdCh4EmssnInKgNbr](#mktbsdch4emssninkgnbr)
- [MktBsdCo2EmssnInKgNbr](#mktbsdco2emssninkgnbr)
- [MktBsdElectrFrGeothermalInKwhNbr](#mktbsdelectrfrgeothermalinkwhnbr)
- [MktBsdElectrFrNonRenewablesKwhRt](#mktbsdelectrfrnonrenewableskwhrt)
- [MktBsdElectriEmssnFctrId](#mktbsdelectriemssnfctrid)
- [MktBsdElectrOthrFossilFuelKwhNbr](#mktbsdelectrothrfossilfuelkwhnbr)
- [MktBsdN2oEmssnInKgNbr](#mktbsdn2oemssninkgnbr)
- [N2oEmissionsInKgNbr](#n2oemissionsinkgnbr)
- [Name](#name)
- [NormalizedMoElectrCnsmpInKwhNbr](#normalizedmoelectrcnsmpinkwhnbr)
- [OccupiedFloorAreaInSqftSize](#occupiedfloorareainsqftsize)
- [OccupiedFloorAreaNumber](#occupiedfloorareanumber)
- [OccupiedFloorAreaUnitId](#occupiedfloorareaunitid)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [OthrLifecyclEmssnFctrSetId](#othrlifecyclemssnfctrsetid)
- [PowerUsageEffectNumber](#powerusageeffectnumber)
- [ProposedEnergyCnsmpNumber](#proposedenergycnsmpnumber)
- [RefrigerantEmssnFctrId](#refrigerantemssnfctrid)
- [RenewableEnergyType](#renewableenergytype)
- [ReportedConsumptionId](#reportedconsumptionid)
- [Scope1EmissionsInTco2eNbr](#scope1emissionsintco2enbr)
- [Scope2LocBasedEmssnInTco2eNbr](#scope2locbasedemssnintco2enbr)
- [Scope2MktBasedEmssnInTco2eNbr](#scope2mktbasedemssnintco2enbr)
- [Scope3DnstrmEmissionsInTco2eNbr](#scope3dnstrmemissionsintco2enbr)
- [Scope3GhgCategory](#scope3ghgcategory)
- [Scope3UpstrmEmissionsInTco2eNbr](#scope3upstrmemissionsintco2enbr)
- [Scp3Ch4EmssnFuelEnrgyNbr](#scp3ch4emssnfuelenrgynbr)
- [Scp3Co2EmssnFuelEnrgyNbr](#scp3co2emssnfuelenrgynbr)
- [Scp3EmssnFuelEnrgyNbr](#scp3emssnfuelenrgynbr)
- [Scp3MktEmssnFuelEnrgyNbr](#scp3mktemssnfuelenrgynbr)
- [Scp3N2oEmssnFuelEnrgyNbr](#scp3n2oemssnfuelenrgynbr)
- [StartDate](#startdate)
- [StnryAssetCrbnFtprntId](#stnryassetcrbnftprntid)
- [StnryAssetEnvrSrcId](#stnryassetenvrsrcid)
- [SuplScope1EmissionsNumber](#suplscope1emissionsnumber)
- [SuplScope2LocBasedEmssnNumber](#suplscope2locbasedemssnnumber)
- [SuplScope2MktBasedEmssnNumber](#suplscope2mktbasedemssnnumber)
- [SuplScope3DnstrmEmssnNum](#suplscope3dnstrmemssnnum)
- [SuplScope3UpstrmEmssnNum](#suplscope3upstrmemssnnum)
- [SupplierId](#supplierid)
- [TotalFloorAreaInSqftSize](#totalfloorareainsqftsize)
- [TotalFloorAreaNumber](#totalfloorareanumber)
- [TotalFloorAreaUnitId](#totalfloorareaunitid)
- [TotalFuelConsumptionInKwhNbr](#totalfuelconsumptioninkwhnbr)
- [TotalRenewableEnergyInKwhNbr](#totalrenewableenergyinkwhnbr)
- [TotRnwlEnrgyExclHydroInKwhNbr](#totrnwlenrgyexclhydroinkwhnbr)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### AllocEnrgyAttrCrBiomassNbr

- **Field API Name:** `AllocEnrgyAttrCrBiomassNbr__c`
- **Data Type:** DOUBLE
- **Description:** Total energy attribute certificate credits from the biomass clean energy type that are allocated to this energy use record.

### AllocEnrgyAttrCrGeothermalNbr

- **Field API Name:** `AllocEnrgyAttrCrGeothermalNbr__c`
- **Data Type:** DOUBLE
- **Description:** Total energy attribute certificate credits from the geothermal clean energy type that are allocated to this energy use record.

### AllocEnrgyAttrCrInKwhNbr

- **Field API Name:** `AllocEnrgyAttrCrInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total energy attribute certificate credits that are allocated to this energy use record.

### AllocEnrgyAttrCrSolarNbr

- **Field API Name:** `AllocEnrgyAttrCrSolarNbr__c`
- **Data Type:** DOUBLE
- **Description:** Total energy attribute certificate credits from the solar clean energy type that are allocated to this energy use record.

### AllocEnrgyAttrCrWindNbr

- **Field API Name:** `AllocEnrgyAttrCrWindNbr__c`
- **Data Type:** DOUBLE
- **Description:** Total energy attribute certificate credits from the wind clean energy type that are allocated to this energy use record.

### AllocRnwbleEnergyInKwhNumber

- **Field API Name:** `ssot__AllocRnwbleEnergyInKwhNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value to override the allocated renewable energy for the energy use record.

### CalculationDetailTxt

- **Field API Name:** `CalculationDetailTxt__c`
- **Data Type:** TEXT
- **Description:** We want to store a json blob of the calculation formula, the actual fields and values used in the calculation, and the conversion factors we used. We use this to generate a CSV for the values used in calculations for every EUR that rolls up to the AEI.

### CarbonFootprintReportDate

- **Field API Name:** `ssot__CarbonFootprintReportDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the carbon footprint data of the associated stationary asset is due to be sent to a reporting body.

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

### CrbnEmssnScopeAlloc

- **Field API Name:** `CrbnEmssnScopeAlloc__c`
- **Data Type:** TEXT
- **Description:** The allocation of fuel consumption for different scope emissions to override the scope allocation defined in the stationary asset for the fuel type.

### DataGapFillingMethod

- **Field API Name:** `ssot__DataGapFillingMethod__c`
- **Data Type:** TEXT
- **Description:** The data gap filling method that's used if this record was generated by the application.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ElectricityEmissionFactorsId

- **Field API Name:** `ssot__ElectricityEmissionFactorsId__c`
- **Data Type:** TEXT
- **Description:** The electricity emissions factors record associated with this location.This is a relationship field.

### ElectrLifecyclEmssnFctrSetId

- **Field API Name:** `ElectrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The greenhouse gas emissions that occur during the electricity lifecycle. This includes emissions from producing electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this energy use record are valid.

### FinalEnergyCnsmpNumber

- **Field API Name:** `ssot__FinalEnergyCnsmpNumber__c`
- **Data Type:** DOUBLE
- **Description:** The final energy consumption calculated using the data gap-filling method.

### FuelCnsmpNumber

- **Field API Name:** `ssot__FuelCnsmpNumber__c`
- **Data Type:** DOUBLE
- **Description:** The amount of fuel consumed during the data entry period.

### FuelCnsmpUnit

- **Field API Name:** `ssot__FuelCnsmpUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the consumed fuel. For custom fuel unit of measure, if the NamespacePrefix exists then this value is {NamespacePrefix}_custom_{DeveloperName of the SustainabilityUom object};

### FuelConsumptionInGigajouleNbr

- **Field API Name:** `FuelConsumptionInGigajouleNbr__c`
- **Data Type:** DOUBLE
- **Description:** The amount of fuel consumed during the data entry period in GJ (gigajoules).

### FuelConsumptionInKwhNbr

- **Field API Name:** `FuelConsumptionInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The amount of fuel consumed during the data entry period in kWh.

### FuelConsumptionUnitRefId

- **Field API Name:** `FuelConsumptionUnitRefId__c`
- **Data Type:** TEXT
- **Description:** The sustainability unit of measure for fuel consumption. This field is a relationship field.

### FuelType

- **Field API Name:** `ssot__FuelType__c`
- **Data Type:** TEXT
- **Description:** The type of fuel consumed for this energy use record.

### FuelTypeRefId

- **Field API Name:** `FuelTypeRefId__c`
- **Data Type:** TEXT
- **Description:** The fuel type record related to the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCompanyOwnedAsset

- **Field API Name:** `IsCompanyOwnedAsset__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the asset is owned by the organization. The default value is

### IsPueMonthlyRange

- **Field API Name:** `IsPueMonthlyRange__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the monthly power usage effectiveness range is between 1 and 2. The default value is

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the stationary asset energy use record is locked for editing because the associated carbon footprint is locked for editing. The default value is

### IsSystemGeneratedRecord

- **Field API Name:** `ssot__IsSystemGeneratedRecord__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the energy use record was created by data gap filling.The default value is false.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ElectrLifecyclEmssnFctrSetId

- **Field API Name:** `KQ_ElectrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectrLifecyclEmssnFctrSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MktBsdElectriEmssnFctrId

- **Field API Name:** `KQ_MktBsdElectriEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MktBsdElectriEmssnFctrId

### KQ_OccupiedFloorAreaUnitId

- **Field API Name:** `KQ_OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupiedFloorAreaUnitId

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### KQ_OthrLifecyclEmssnFctrSetId

- **Field API Name:** `KQ_OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OthrLifecyclEmssnFctrSetId

### KQ_RefrigerantEmssnFctrId

- **Field API Name:** `KQ_RefrigerantEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RefrigerantEmssnFctrId

### KQ_ReportedConsumptionId

- **Field API Name:** `KQ_ReportedConsumptionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReportedConsumptionId

### KQ_StnryAssetCrbnFtprntId

- **Field API Name:** `KQ_StnryAssetCrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetCrbnFtprntId

### KQ_StnryAssetEnvrSrcId

- **Field API Name:** `KQ_StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StnryAssetEnvrSrcId

### KQ_TotalFloorAreaUnitId

- **Field API Name:** `KQ_TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TotalFloorAreaUnitId

### LocBasedElectrFrBiomassInKwhNbr

- **Field API Name:** `LocBasedElectrFrBiomassInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from biomass for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFrNuclearInKwhNbr

- **Field API Name:** `LocBasedElectrFrNuclearInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from nuclear power for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFromCoalInKwhNbr

- **Field API Name:** `LocBasedElectrFromCoalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from coal for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFromGasInKwhNbr

- **Field API Name:** `LocBasedElectrFromGasInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from gas for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFromHydroInKwhNbr

- **Field API Name:** `LocBasedElectrFromHydroInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from hydroelectric energy sources for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFromOilInKwhNbr

- **Field API Name:** `LocBasedElectrFromOilInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from oil for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFromSolarInKwhNbr

- **Field API Name:** `LocBasedElectrFromSolarInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from solar photovoltaic energy sources for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFromWindInKwhNbr

- **Field API Name:** `LocBasedElectrFromWindInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from wind for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBasedElectrFrOthrFuelInKwhNbr

- **Field API Name:** `LocBasedElectrFrOthrFuelInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fuel energy sources for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBsdElectrFrGeothermalInKwhNbr

- **Field API Name:** `LocBsdElectrFrGeothermalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from geothermal energy sources for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBsdElectrFrNonRenewablesKwhNbr

- **Field API Name:** `LocBsdElectrFrNonRenewablesKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from geothermal energy sources for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### LocBsdElectrOthrFossilFuelKwhNbr

- **Field API Name:** `LocBsdElectrOthrFossilFuelKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fossil fuel energy sources for all the associated energy use records, that’s used to calculate emissions using the location-based method.

### MktBasedElectrFrBiomassInKwhNbr

- **Field API Name:** `MktBasedElectrFrBiomassInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from biomass for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFrNuclearInKwhNbr

- **Field API Name:** `MktBasedElectrFrNuclearInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from nuclear power for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFromCoalInKwhNbr

- **Field API Name:** `MktBasedElectrFromCoalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from coal for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFromGasInKwhNbr

- **Field API Name:** `MktBasedElectrFromGasInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from gas for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFromHydroInKwhNbr

- **Field API Name:** `MktBasedElectrFromHydroInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from hydroelectric energy sources for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFromOilInKwhNbr

- **Field API Name:** `MktBasedElectrFromOilInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from oil for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFromSolarInKwhNbr

- **Field API Name:** `MktBasedElectrFromSolarInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from solar photovoltaic energy sources for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrFromWindInKwhNbr

- **Field API Name:** `MktBasedElectrFromWindInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from wind for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBasedElectrOthrFuelInKwhNbr

- **Field API Name:** `MktBasedElectrOthrFuelInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fuel energy sources for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBsdCh4EmssnInKgNbr

- **Field API Name:** `MktBsdCh4EmssnInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions for the associated energy use record, that’s calculated using the market-based method.

### MktBsdCo2EmssnInKgNbr

- **Field API Name:** `MktBsdCo2EmssnInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions for the associated energy use record, that’s calculated using the market-based method.

### MktBsdElectrFrGeothermalInKwhNbr

- **Field API Name:** `MktBsdElectrFrGeothermalInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from geothermal energy sources for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBsdElectrFrNonRenewablesKwhRt

- **Field API Name:** `MktBsdElectrFrNonRenewablesKwhRt__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of total non-renewable energy generated from coal, gas, nuclear, oil, and other sources for this market.

### MktBsdElectriEmssnFctrId

- **Field API Name:** `ssot__MktBsdElectriEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The electricity emissions factors record associated with this energy use record that's used to calculate emissions using the market-based method.

### MktBsdElectrOthrFossilFuelKwhNbr

- **Field API Name:** `MktBsdElectrOthrFossilFuelKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total electricity generated from other fossil fuel energy sources for all the associated energy use records, that’s used to calculate emissions using the market-based method.

### MktBsdN2oEmssnInKgNbr

- **Field API Name:** `MktBsdN2oEmssnInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions for the associated energy use record, that’s calculated using the market-based method.

### N2oEmissionsInKgNbr

- **Field API Name:** `N2oEmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions that are calculated for this energy use record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name for this energy use record.

### NormalizedMoElectrCnsmpInKwhNbr

- **Field API Name:** `NormalizedMoElectrCnsmpInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized value of the average monthly electricity consumption that’s calculated based on the electricity consumption, report start date, and report end date.

### OccupiedFloorAreaInSqftSize

- **Field API Name:** `OccupiedFloorAreaInSqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The floor area occupied by the stationary asset associated with this energy use record in square foot.

### OccupiedFloorAreaNumber

- **Field API Name:** `ssot__OccupiedFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value to override the occupied floor area of the associated stationary asset.

### OccupiedFloorAreaUnitId

- **Field API Name:** `ssot__OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the occupied floor area of the stationary asset associated with this energy use record.

### OtherEmssnFctrId

- **Field API Name:** `ssot__OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emission factors that are used to calculate the emissions.This is a relationship field.

### OthrLifecyclEmssnFctrSetId

- **Field API Name:** `OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The other lifecycle emission factor set record related to the energy use.

### PowerUsageEffectNumber

- **Field API Name:** `ssot__PowerUsageEffectNumber__c`
- **Data Type:** DOUBLE
- **Description:** The ratio that describes how efficiently a computer data center uses the energy.

### ProposedEnergyCnsmpNumber

- **Field API Name:** `ssot__ProposedEnergyCnsmpNumber__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption proposed by the data gap-filling method.

### RefrigerantEmssnFctrId

- **Field API Name:** `ssot__RefrigerantEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The refrigerant emissions factor record containing global warming potential values.This is a relationship field.

### RenewableEnergyType

- **Field API Name:** `ssot__RenewableEnergyType__c`
- **Data Type:** TEXT
- **Description:** The energy type to override the renewable energy that's accounted for in an allocated renewable energy.

### ReportedConsumptionId

- **Field API Name:** `ssot__ReportedConsumptionId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. StationaryAssetEnergyUses is the relationship name and Reported Consumption is the referenced object. Maximum size is 15 characters.

### Scope1EmissionsInTco2eNbr

- **Field API Name:** `Scope1EmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1 emissions from all the associated energy use records and supplemental emissions.

### Scope2LocBasedEmssnInTco2eNbr

- **Field API Name:** `Scope2LocBasedEmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that’s calculated based on the location-based data of grid emissions.

### Scope2MktBasedEmssnInTco2eNbr

- **Field API Name:** `Scope2MktBasedEmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that's calculated based on the utility-provided emissions data and allocated renewable energy.

### Scope3DnstrmEmissionsInTco2eNbr

- **Field API Name:** `Scope3DnstrmEmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions from downstream activities. This value is calculated based on the scope 3 downstream emission values and supplemental scope 3 downstream emission values of all the associated energy use records.

### Scope3GhgCategory

- **Field API Name:** `Scope3GhgCategory__c`
- **Data Type:** TEXT
- **Description:** Specifies the scope 3 GHG category related to the energy use by the stationary asset environmental source. Possible values are:

### Scope3UpstrmEmissionsInTco2eNbr

- **Field API Name:** `Scope3UpstrmEmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### Scp3Ch4EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3Ch4EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The methane (CH4) emissions from producing, transmitting, and delivering fuels and energy a company purchases.

### Scp3Co2EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3Co2EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The carbon dioxide (CO2) emissions from producing, transmitting, and delivering fuels and energy a company purchases.

### Scp3EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The emissions, measured in metric tons, that occur upstream from a company's direct use of energy, such as the extraction, refining, production, transmission, and transport of fuels.

### Scp3MktEmssnFuelEnrgyNbr

- **Field API Name:** `Scp3MktEmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The market-based emissions, measured in metric tons, that occur upstream from a company's direct use of energy, such as the extraction, refining, production, transmission, and transport of fuels.

### Scp3N2oEmssnFuelEnrgyNbr

- **Field API Name:** `Scp3N2oEmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The nitrous oxide (N2O) emissions from producing, transmitting, and delivering fuels and energy a company purchases.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this energy use record are valid.

### StnryAssetCrbnFtprntId

- **Field API Name:** `ssot__StnryAssetCrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset carbon footprint record associated with this energy use record.This is a relationship field.

### StnryAssetEnvrSrcId

- **Field API Name:** `ssot__StnryAssetEnvrSrcId__c`
- **Data Type:** TEXT
- **Description:** The stationary asset environmental source record associated with this energy use record.This is a relationship field.

### SuplScope1EmissionsNumber

- **Field API Name:** `ssot__SuplScope1EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 1 emissions value that's added to the calculated total scope 1 emissions value.

### SuplScope2LocBasedEmssnNumber

- **Field API Name:** `ssot__SuplScope2LocBasedEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 location-based emissions value that's added to the calculated total scope 2 location-based emissions value.

### SuplScope2MktBasedEmssnNumber

- **Field API Name:** `ssot__SuplScope2MktBasedEmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 market-based emissions value that's added to the calculated total scope 2 market-based emissions value.

### SuplScope3DnstrmEmssnNum

- **Field API Name:** `ssot__SuplScope3DnstrmEmssnNum__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from downstream activities that's added to the calculated total scope 3 emissions value.

### SuplScope3UpstrmEmssnNum

- **Field API Name:** `ssot__SuplScope3UpstrmEmssnNum__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value from upstream activities that's added to the calculated total scope 3 emissions value.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier that's  associated with this energy use record.This is a relationship field.

### TotalFloorAreaInSqftSize

- **Field API Name:** `TotalFloorAreaInSqftSize__c`
- **Data Type:** DOUBLE
- **Description:** The total floor area of the stationary asset associated with this energy use record in square foot.

### TotalFloorAreaNumber

- **Field API Name:** `ssot__TotalFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value to override the total floor area of the associated stationary asset environmental source.

### TotalFloorAreaUnitId

- **Field API Name:** `ssot__TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the total floor area of the stationary asset associated with this energy use record.

### TotalFuelConsumptionInKwhNbr

- **Field API Name:** `TotalFuelConsumptionInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total fuel consumed in kWh. This value is calculated by multiplying the electricity consumed with the power usage effectiveness value.

### TotalRenewableEnergyInKwhNbr

- **Field API Name:** `TotalRenewableEnergyInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total renewable energy in kWh that's calculated based on the market-based grid mix values and the allocated renewable energy value.

### TotRnwlEnrgyExclHydroInKwhNbr

- **Field API Name:** `TotRnwlEnrgyExclHydroInKwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total renewable energy excluding hydroelectric energy. This value is calculated based on the market-based grid mix values and allocated renewable energy values.
