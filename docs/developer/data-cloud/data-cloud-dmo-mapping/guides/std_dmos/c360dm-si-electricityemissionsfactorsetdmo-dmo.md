---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 275f7e088fb4b229b52e7ed213d0a8af339cb0ab825a52dced9b59bc6f1eb9d6
title: Electricity Emission Factor Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-electricityemissionsfactorsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electricityemissionsfactorsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a4c6a3ac6eb5da08ae677f29c15846e4a064af9013aa33f083938b10fc0fd8b
products:
  - Data 360
---
# Electricity Emission Factor Set DMO

## Object Properties

**Object API Name:** `ssot__ElectricityEmissionsFactorSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionRateInTgwhQty](#ch4emissionrateintgwhqty)
- [Ch4EmissionRateNumber](#ch4emissionratenumber)
- [Ch4EmissionRateUnit](#ch4emissionrateunit)
- [CityName](#cityname)
- [Co2eEmissionRateInTmwhQty](#co2eemissionrateintmwhqty)
- [Co2eEmissionRateNumber](#co2eemissionratenumber)
- [Co2eEmissionRateUnit](#co2eemissionrateunit)
- [Co2EmissionRateInTmwhQty](#co2emissionrateintmwhqty)
- [Co2EmissionRateNumber](#co2emissionratenumber)
- [Co2EmissionRateUnit](#co2emissionrateunit)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceName](#emissionfactordatasourcename)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [EmissionsFactorType](#emissionsfactortype)
- [ExternalIdentifier](#externalidentifier)
- [GenlConversionFctrRevisionDate](#genlconversionfctrrevisiondate)
- [GridSubregionName](#gridsubregionname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [KQ_StateId](#kq_stateid)
- [LocationBasedBiomassMixPercentage](#locationbasedbiomassmixpercentage)
- [LocationBasedCoalMixPercentage](#locationbasedcoalmixpercentage)
- [LocationBasedGasMixPercentage](#locationbasedgasmixpercentage)
- [LocationBasedMixPct](#locationbasedmixpct)
- [LocationBasedNuclearMixPercentage](#locationbasednuclearmixpercentage)
- [LocationBasedOilMixPercentage](#locationbasedoilmixpercentage)
- [LocationBasedOtherFuelMixPercentage](#locationbasedotherfuelmixpercentage)
- [LocationBasedSolarMixPercentage](#locationbasedsolarmixpercentage)
- [LocationBasedWindMixPercentage](#locationbasedwindmixpercentage)
- [LocBasedGeothermalMixPercentage](#locbasedgeothermalmixpercentage)
- [LocBasedHydroelectrMixPercentage](#locbasedhydroelectrmixpercentage)
- [LocBasedOtherFossilFuelMixPercentage](#locbasedotherfossilfuelmixpercentage)
- [LocBasedRenewableEnergyPct](#locbasedrenewableenergypct)
- [LocBsdRenewableEnrgyNonHydroPct](#locbsdrenewableenrgynonhydropct)
- [MarketBasedBiomassMixPercentage](#marketbasedbiomassmixpercentage)
- [MarketBasedCoalMixPercentage](#marketbasedcoalmixpercentage)
- [MarketBasedGasMixPercentage](#marketbasedgasmixpercentage)
- [MarketBasedMixPct](#marketbasedmixpct)
- [MarketBasedNuclearMixPercentage](#marketbasednuclearmixpercentage)
- [MarketBasedOilMixPercentage](#marketbasedoilmixpercentage)
- [MarketBasedOtherFuelMixPercentage](#marketbasedotherfuelmixpercentage)
- [MarketBasedSolarMixPercentage](#marketbasedsolarmixpercentage)
- [MarketBasedWindMixPercentage](#marketbasedwindmixpercentage)
- [MktBasedGeothermalMixPercentage](#mktbasedgeothermalmixpercentage)
- [MktBasedHydroelectrMixPercentage](#mktbasedhydroelectrmixpercentage)
- [MktBasedOtherFossilFuelMixPercentage](#mktbasedotherfossilfuelmixpercentage)
- [MktBasedRenewableEnergyPct](#mktbasedrenewableenergypct)
- [MktBsdCh4EmssnRateNumber](#mktbsdch4emssnratenumber)
- [MktBsdCh4EmssnRateUnit](#mktbsdch4emssnrateunit)
- [MktBsdCh4EmssnRtInTgwhQty](#mktbsdch4emssnrtintgwhqty)
- [MktBsdCo2eEmissionRateInTmwhQty](#mktbsdco2eemissionrateintmwhqty)
- [MktBsdCo2eEmissionRateNumber](#mktbsdco2eemissionratenumber)
- [MktBsdCo2eEmissionRateUnit](#mktbsdco2eemissionrateunit)
- [MktBsdCo2EmssnRateNumber](#mktbsdco2emssnratenumber)
- [MktBsdCo2EmssnRateUnit](#mktbsdco2emssnrateunit)
- [MktBsdCo2EmssnRtInTmwhQty](#mktbsdco2emssnrtintmwhqty)
- [MktBsdDataSrcType](#mktbsddatasrctype)
- [MktBsdElectrSupplierId](#mktbsdelectrsupplierid)
- [MktBsdN2oEmssnRateNumber](#mktbsdn2oemssnratenumber)
- [MktBsdN2oEmssnRateUnit](#mktbsdn2oemssnrateunit)
- [MktBsdN2oEmssnRtInTgwhQty](#mktbsdn2oemssnrtintgwhqty)
- [MktBsdRenewableEnrgyNonHydroPct](#mktbsdrenewableenrgynonhydropct)
- [N2oEmissionRateInTgwhQty](#n2oemissionrateintgwhqty)
- [N2oEmissionRateNumber](#n2oemissionratenumber)
- [N2oEmissionRateUnit](#n2oemissionrateunit)
- [Name](#name)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [PostalCodeSetList](#postalcodesetlist)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)
- [StateId](#stateid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4EmissionRateInTgwhQty

- **Field API Name:** `Ch4EmissionRateInTgwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions rate in tonnes per gigawatt hour. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### Ch4EmissionRateNumber

- **Field API Name:** `ssot__Ch4EmissionRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions rate. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### Ch4EmissionRateUnit

- **Field API Name:** `ssot__Ch4EmissionRateUnit__c`
- **Data Type:** TEXT
- **Description:** The total annual CO2 equivalent output emission rate in tonnes per megawatt-hour.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city for which this electricity emissions factor set is valid.

### Co2eEmissionRateInTmwhQty

- **Field API Name:** `Co2eEmissionRateInTmwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The total annual CO2 equivalent output emission rate in tonnes per megawatt-hour.

### Co2eEmissionRateNumber

- **Field API Name:** `ssot__Co2eEmissionRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total annual CO2 equivalent output emission rate for a grid subregion that's calculated using the location-based method. This value overrides the value calculated by using CO2, CH4, and N2O factors.

### Co2eEmissionRateUnit

- **Field API Name:** `ssot__Co2eEmissionRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the CO2 output emission rate.

### Co2EmissionRateInTmwhQty

- **Field API Name:** `Co2EmissionRateInTmwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions rate in tonnes per megawatt-hour. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### Co2EmissionRateNumber

- **Field API Name:** `ssot__Co2EmissionRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions rate. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### Co2EmissionRateUnit

- **Field API Name:** `ssot__Co2EmissionRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the CH4 output emission rate.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country for which this electricity emissions factor set is valid.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionFactorDataSourceName

- **Field API Name:** `ssot__EmissionFactorDataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYear

- **Field API Name:** `ssot__EmissionFactorUpdateYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this reference data for the emissions factor was most recently updated.

### EmissionsFactorType

- **Field API Name:** `ssot__EmissionsFactorType__c`
- **Data Type:** TEXT
- **Description:** Whether this Electricity Emissions Factor is Location-based, Market-Based, or both.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** External Id of this emissions factor.

### GenlConversionFctrRevisionDate

- **Field API Name:** `ssot__GenlConversionFctrRevisionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the electricity grid reference data for the emissions factors record is revised by the publishing authority.

### GridSubregionName

- **Field API Name:** `ssot__GridSubregionName__c`
- **Data Type:** TEXT
- **Description:** The electricity grid subregion for which this electricity emissions factor set is valid.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ElectricityEmissionsFactorSet record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### KQ_StateId

- **Field API Name:** `KQ_StateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateId

### LocationBasedBiomassMixPercentage

- **Field API Name:** `ssot__LocationBasedBiomassMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from biomass based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedCoalMixPercentage

- **Field API Name:** `ssot__LocationBasedCoalMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from coal based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedGasMixPercentage

- **Field API Name:** `ssot__LocationBasedGasMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from gas based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedMixPct

- **Field API Name:** `LocationBasedMixPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of electricity generated from all sources based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedNuclearMixPercentage

- **Field API Name:** `ssot__LocationBasedNuclearMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from nuclear power source based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedOilMixPercentage

- **Field API Name:** `ssot__LocationBasedOilMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from oil based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedOtherFuelMixPercentage

- **Field API Name:** `ssot__LocationBasedOtherFuelMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from other fuels based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedSolarMixPercentage

- **Field API Name:** `ssot__LocationBasedSolarMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from solar photovoltaic cells based on the region's grid mix data from governmental or non-governmental organizations.

### LocationBasedWindMixPercentage

- **Field API Name:** `ssot__LocationBasedWindMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from wind based on the region's grid mix data from governmental or non-governmental organizations.

### LocBasedGeothermalMixPercentage

- **Field API Name:** `ssot__LocBasedGeothermalMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from geothermal source based on the region's grid mix data from governmental or non-governmental organizations.

### LocBasedHydroelectrMixPercentage

- **Field API Name:** `ssot__LocBasedHydroelectrMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from hydroelectric power source based on the region's grid mix data from governmental or non-governmental organizations.

### LocBasedOtherFossilFuelMixPercentage

- **Field API Name:** `ssot__LocBasedOtherFossilFuelMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from other fossil fuels based on the region's grid mix data from governmental or non-governmental organizations.

### LocBasedRenewableEnergyPct

- **Field API Name:** `LocBasedRenewableEnergyPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, wind, and hydroelectricity that's calculated based on the location-based data.

### LocBsdRenewableEnrgyNonHydroPct

- **Field API Name:** `LocBsdRenewableEnrgyNonHydroPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, and wind that's calculated based on the location-based data.

### MarketBasedBiomassMixPercentage

- **Field API Name:** `ssot__MarketBasedBiomassMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from biomass based on the grid mix data from the electricity supplier.

### MarketBasedCoalMixPercentage

- **Field API Name:** `ssot__MarketBasedCoalMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from coal based on the grid mix data from the electricity supplier.

### MarketBasedGasMixPercentage

- **Field API Name:** `ssot__MarketBasedGasMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from gas based on the grid mix data from the electricity supplier.

### MarketBasedMixPct

- **Field API Name:** `MarketBasedMixPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of electricity generated from all sources based on the grid mix data from the electricity supplier.

### MarketBasedNuclearMixPercentage

- **Field API Name:** `ssot__MarketBasedNuclearMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from nuclear power source based on the grid mix data from the electricity supplier.

### MarketBasedOilMixPercentage

- **Field API Name:** `ssot__MarketBasedOilMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from oil based on the grid mix data from the electricity supplier.

### MarketBasedOtherFuelMixPercentage

- **Field API Name:** `ssot__MarketBasedOtherFuelMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from other fuels based on the grid mix data from the electricity supplier.

### MarketBasedSolarMixPercentage

- **Field API Name:** `ssot__MarketBasedSolarMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from solar photovoltaic cells based on the grid mix data from the electricity supplier.

### MarketBasedWindMixPercentage

- **Field API Name:** `ssot__MarketBasedWindMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from wind based on the grid mix data from the electricity supplier.

### MktBasedGeothermalMixPercentage

- **Field API Name:** `ssot__MktBasedGeothermalMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from geothermal power source based on the grid mix data from the electricity supplier.

### MktBasedHydroelectrMixPercentage

- **Field API Name:** `ssot__MktBasedHydroelectrMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from hydroelectric power source based on the grid mix data from the electricity supplier.

### MktBasedOtherFossilFuelMixPercentage

- **Field API Name:** `ssot__MktBasedOtherFossilFuelMixPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of electricity generated from other fossil fuels based on the grid mix data from the electricity supplier.

### MktBasedRenewableEnergyPct

- **Field API Name:** `MktBasedRenewableEnergyPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, wind, and hydroelectricity that's calculated based on the market-based data.

### MktBsdCh4EmssnRateNumber

- **Field API Name:** `ssot__MktBsdCh4EmssnRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The rate of market-based CH4 emissions. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### MktBsdCh4EmssnRateUnit

- **Field API Name:** `ssot__MktBsdCh4EmssnRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the rate of market-based CH4 emissions output.

### MktBsdCh4EmssnRtInTgwhQty

- **Field API Name:** `MktBsdCh4EmssnRtInTgwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The rate of market-based CH4 emissions in tonnes per gigawatt hour. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### MktBsdCo2eEmissionRateInTmwhQty

- **Field API Name:** `MktBsdCo2eEmissionRateInTmwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The annual carbon dioxide equivalent output emission rate that's calculated based on the market-based data.

### MktBsdCo2eEmissionRateNumber

- **Field API Name:** `ssot__MktBsdCo2eEmissionRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The annual carbon dioxide equivalent output emission rate that's calculated based on the market-based data of the electricity grid subregion.

### MktBsdCo2eEmissionRateUnit

- **Field API Name:** `ssot__MktBsdCo2eEmissionRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the carbon dioxide equivalent market-based output emission rate.

### MktBsdCo2EmssnRateNumber

- **Field API Name:** `ssot__MktBsdCo2EmssnRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The rate of market-based CO2 emissions. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### MktBsdCo2EmssnRateUnit

- **Field API Name:** `ssot__MktBsdCo2EmssnRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the rate of market-based CO2 emissions output.

### MktBsdCo2EmssnRtInTmwhQty

- **Field API Name:** `MktBsdCo2EmssnRtInTmwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The rate of market-based CO2 emissions in tonnes per megawatt hour. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### MktBsdDataSrcType

- **Field API Name:** `ssot__MktBsdDataSrcType__c`
- **Data Type:** TEXT
- **Description:** The type of data source of the market-based conversion factor for the electricity emissions factor.

### MktBsdElectrSupplierId

- **Field API Name:** `ssot__MktBsdElectrSupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier of electricity associated with this electricity emissions factor.

### MktBsdN2oEmssnRateNumber

- **Field API Name:** `ssot__MktBsdN2oEmssnRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The rate of market-based N2O emissions. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### MktBsdN2oEmssnRateUnit

- **Field API Name:** `ssot__MktBsdN2oEmssnRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the rate of market-based N2O emissions output.

### MktBsdN2oEmssnRtInTgwhQty

- **Field API Name:** `MktBsdN2oEmssnRtInTgwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The rate of market-based N2O emissions in tonnes per gigawatt hour. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### MktBsdRenewableEnrgyNonHydroPct

- **Field API Name:** `MktBsdRenewableEnrgyNonHydroPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of electricity generated from renewable resources such as biomass, geothermal, solar, and wind that's calculated based on the market-based data.

### N2oEmissionRateInTgwhQty

- **Field API Name:** `N2oEmissionRateInTgwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions rate in tonnes per gigawatt hour. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### N2oEmissionRateNumber

- **Field API Name:** `ssot__N2oEmissionRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions rate. This field is informational only and doesn't impact the carbon dioxide equivalent calculations.

### N2oEmissionRateUnit

- **Field API Name:** `ssot__N2oEmissionRateUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the N2O output emission rate.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### OtherEmssnFctrId

- **Field API Name:** `ssot__OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emissions factor set record containing global warming potential values for CH4 and N2O.

### PostalCodeSetList

- **Field API Name:** `ssot__PostalCodeSetList__c`
- **Data Type:** TEXT
- **Description:** The valid postal codes for this electricity emissions factor set.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates.

### StateId

- **Field API Name:** `ssot__StateId__c`
- **Data Type:** TEXT
- **Description:** The state for which this electricity emissions factor set is valid.
