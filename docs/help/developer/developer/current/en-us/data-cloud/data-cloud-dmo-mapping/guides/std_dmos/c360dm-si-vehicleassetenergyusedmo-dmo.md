---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 673f2bfa761a737b34930fedbc79dc8ae97a783c7086eb5af3404d983b1c1a5c
title: Vehicle Asset Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicleassetenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fa0865401131d5dd42d6deccfd48dd58a0d651317f61d0fd3bc24815c1c8f62
products:
  - Data 360
---
# Vehicle Asset Energy Use DMO

## Object Properties

**Object API Name:** `ssot__VehicleAssetEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DistanceUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **VehicleAssetEmssnSrcId** has a FOREIGNKEY relationship with the [Vehicle Asset Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.md) `Id` field.
- **VehicleAssetCrbnFtprntId** has a FOREIGNKEY relationship with the [Vehicle Asset Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetcarbonfootprintdmo-dmo.md) `Id` field.
- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **OthrLifecyclEmssnFctrSetId** has a FOREIGNKEY relationship with the [Othr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AircraftFuelEconomyInGphRt](#aircraftfueleconomyingphrt)
- [AircraftFuelEconomyNumber](#aircraftfueleconomynumber)
- [AircraftFuelEconomyUnit](#aircraftfueleconomyunit)
- [AircraftType](#aircrafttype)
- [CalculationDetailTxt](#calculationdetailtxt)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsInKgNbr](#ch4emissionsinkgnbr)
- [Co2EmissionsInKgNbr](#co2emissionsinkgnbr)
- [CostCenter](#costcenter)
- [CrbnEmssnScopeAlloc](#crbnemssnscopealloc)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Distance](#distance)
- [DistanceUnitId](#distanceunitid)
- [EndDate](#enddate)
- [FlightDate](#flightdate)
- [FlightDurationInHours](#flightdurationinhours)
- [FuelConsumptionNumber](#fuelconsumptionnumber)
- [FuelConsumptionUnit](#fuelconsumptionunit)
- [FuelConsumptionUnitRefId](#fuelconsumptionunitrefid)
- [FuelEfficiencyInMpgNbr](#fuelefficiencyinmpgnbr)
- [FuelEfficiencyNumber](#fuelefficiencynumber)
- [FuelEfficiencyUnit](#fuelefficiencyunit)
- [FuelType](#fueltype)
- [FuelTypeRefId](#fueltyperefid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCompanyOwnedAsset](#iscompanyownedasset)
- [IsRecordLocked](#isrecordlocked)
- [KQ_AccountId](#kq_accountid)
- [KQ_DistanceUnitId](#kq_distanceunitid)
- [KQ_Id](#kq_id)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [KQ_OthrLifecyclEmssnFctrSetId](#kq_othrlifecyclemssnfctrsetid)
- [KQ_VehicleAssetCrbnFtprntId](#kq_vehicleassetcrbnftprntid)
- [KQ_VehicleAssetEmssnSrcId](#kq_vehicleassetemssnsrcid)
- [N2oEmissionsInKgNbr](#n2oemissionsinkgnbr)
- [Name](#name)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [OthrLifecyclEmssnFctrSetId](#othrlifecyclemssnfctrsetid)
- [Scope1EmissionsInTco2eNbr](#scope1emissionsintco2enbr)
- [Scope2LocBasedEmssnInTco2eNbr](#scope2locbasedemssnintco2enbr)
- [Scope2MktBasedEmssnInTco2eNbr](#scope2mktbasedemssnintco2enbr)
- [Scope3DnstrmEmissionsInTco2eNbr](#scope3dnstrmemissionsintco2enbr)
- [Scope3GhgCategory](#scope3ghgcategory)
- [Scope3UpstrmEmissionsInTco2eNbr](#scope3upstrmemissionsintco2enbr)
- [Scp3Ch4EmssnFuelEnrgyNbr](#scp3ch4emssnfuelenrgynbr)
- [Scp3Co2EmssnFuelEnrgyNbr](#scp3co2emssnfuelenrgynbr)
- [Scp3EmssnFuelEnrgyNbr](#scp3emssnfuelenrgynbr)
- [Scp3N2oEmssnFuelEnrgyNbr](#scp3n2oemssnfuelenrgynbr)
- [StartDate](#startdate)
- [SuplScope1EmissionsNumber](#suplscope1emissionsnumber)
- [SuplScope2LocationBasedEmssn](#suplscope2locationbasedemssn)
- [SuplScope2MarketBasedEmssn](#suplscope2marketbasedemssn)
- [SuplScope3DnstrmEmissionsNumber](#suplscope3dnstrmemissionsnumber)
- [SuplScope3UpstrmEmissionsNumber](#suplscope3upstrmemissionsnumber)
- [SupplierId](#supplierid)
- [TotalFuelConsumptionInGalNbr](#totalfuelconsumptioningalnbr)
- [TotalFuelConsumptionInLiterNbr](#totalfuelconsumptioninliternbr)
- [VehicleAssetCrbnFtprntId](#vehicleassetcrbnftprntid)
- [VehicleAssetEmssnSrcId](#vehicleassetemssnsrcid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### AircraftFuelEconomyInGphRt

- **Field API Name:** `AircraftFuelEconomyInGphRt__c`
- **Data Type:** DOUBLE
- **Description:** The fuel economy of the aircraft in gallons per hour.

### AircraftFuelEconomyNumber

- **Field API Name:** `ssot__AircraftFuelEconomyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel economy of the aircraft.

### AircraftFuelEconomyUnit

- **Field API Name:** `ssot__AircraftFuelEconomyUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the fuel economy of the aircraft.

### AircraftType

- **Field API Name:** `ssot__AircraftType__c`
- **Data Type:** TEXT
- **Description:** The type of aircraft.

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

### CostCenter

- **Field API Name:** `ssot__CostCenter__c`
- **Data Type:** TEXT
- **Description:** The cost center associated with this energy use record.

### CrbnEmssnScopeAlloc

- **Field API Name:** `CrbnEmssnScopeAlloc__c`
- **Data Type:** TEXT
- **Description:** The allocation of fuel consumption for different scope emissions to override the scope allocation defined in the vehicle asset for the fuel type.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Distance

- **Field API Name:** `ssot__Distance__c`
- **Data Type:** DOUBLE
- **Description:** The distance traveled. For a fleet vehicle, the distance is calculated if you've already entered the fuel efficiency and fuel consumption.

### DistanceUnitId

- **Field API Name:** `ssot__DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the distance travelled.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this energy use record are valid.

### FlightDate

- **Field API Name:** `ssot__FlightDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the flight was taken.

### FlightDurationInHours

- **Field API Name:** `ssot__FlightDurationInHours__c`
- **Data Type:** DOUBLE
- **Description:** The duration of the flight in hours.

### FuelConsumptionNumber

- **Field API Name:** `ssot__FuelConsumptionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The calculated fuel consumption when you enter the distance and fuel effeciency.

### FuelConsumptionUnit

- **Field API Name:** `ssot__FuelConsumptionUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the consumed fuel. For custom fuel unit of measure, if the NamespacePrefix exists then this value is {NamespacePrefix}_custom_{DeveloperName of the SustainabilityUom object};

### FuelConsumptionUnitRefId

- **Field API Name:** `FuelConsumptionUnitRefId__c`
- **Data Type:** TEXT
- **Description:** The sustainability unit of measure for fuel consumption. This field is a relationship field.

### FuelEfficiencyInMpgNbr

- **Field API Name:** `FuelEfficiencyInMpgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The fuel efficiency of the vehicle in miles per gallons.

### FuelEfficiencyNumber

- **Field API Name:** `ssot__FuelEfficiencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel efficiency value. For a fleet vehicle, the fuel efficiency is calculated if you've already entered the distance and fuel consumption.

### FuelEfficiencyUnit

- **Field API Name:** `ssot__FuelEfficiencyUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the fuel efficiency of the vehicle.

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
- **Description:** Indicates whether the asset is owned by the organization. The default value is 'false'.

### IsRecordLocked

- **Field API Name:** `IsRecordLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the vehicle asset energy use record is locked for editing because the associated carbon footprint is locked for editing. The default value is 'false'.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_DistanceUnitId

- **Field API Name:** `KQ_DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceUnitId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### KQ_OthrLifecyclEmssnFctrSetId

- **Field API Name:** `KQ_OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OthrLifecyclEmssnFctrSetId

### KQ_VehicleAssetCrbnFtprntId

- **Field API Name:** `KQ_VehicleAssetCrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleAssetCrbnFtprntId

### KQ_VehicleAssetEmssnSrcId

- **Field API Name:** `KQ_VehicleAssetEmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleAssetEmssnSrcId

### N2oEmissionsInKgNbr

- **Field API Name:** `N2oEmissionsInKgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions that are calculated for this energy use record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### OtherEmssnFctrId

- **Field API Name:** `ssot__OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emission factors that are used to calculate the emissions.

### OthrLifecyclEmssnFctrSetId

- **Field API Name:** `OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The other lifecycle emission factor set record related to the energy use.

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
- **Description:** Specifies the scope 3 GHG category for the total scope 3 emissions related to the energy use by the stationary asset environmental source. Possible values are:

### Scope3UpstrmEmissionsInTco2eNbr

- **Field API Name:** `Scope3UpstrmEmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### Scp3Ch4EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3Ch4EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The methane (CH4) emissions, measured in kilograms, from producing, transmitting, and delivering fuels and energy a vehicle uses.

### Scp3Co2EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3Co2EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The carbon dioxide (CO2) emissions, measured in kilograms, from producing, transmitting, and delivering fuels and energy a vehicle uses.

### Scp3EmssnFuelEnrgyNbr

- **Field API Name:** `Scp3EmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The emissions, measured in metric tons, that occur upstream from a company's direct use of energy in a vehicle, such as the extraction, refining, production, transmission, and transport of fuels.

### Scp3N2oEmssnFuelEnrgyNbr

- **Field API Name:** `Scp3N2oEmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** The nitrous oxide (N2O) emissions, measured in kilograms, from producing, transmitting, and delivering fuels and energy a vehicle uses.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this energy use record are valid.

### SuplScope1EmissionsNumber

- **Field API Name:** `ssot__SuplScope1EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 1 emissions value that's added to the calculated total scope 1 emissions value.

### SuplScope2LocationBasedEmssn

- **Field API Name:** `ssot__SuplScope2LocationBasedEmssn__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 2 location-based emissions value that's added to the calculated total scope 2 location-based emissions value.

### SuplScope2MarketBasedEmssn

- **Field API Name:** `ssot__SuplScope2MarketBasedEmssn__c`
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

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier that's  associated with this energy use record.

### TotalFuelConsumptionInGalNbr

- **Field API Name:** `TotalFuelConsumptionInGalNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total fuel consumed in US gallons.

### TotalFuelConsumptionInLiterNbr

- **Field API Name:** `TotalFuelConsumptionInLiterNbr__c`
- **Data Type:** DOUBLE
- **Description:** The total fuel consumed in liters. For a private jet, the fuel consumption and unit values are prioritized for calculations over the aircraft fuel economy values. For a fleet vehicle, the fuel consumption value is the value converted to liters.

### VehicleAssetCrbnFtprntId

- **Field API Name:** `ssot__VehicleAssetCrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The vehicle asset carbon footprint record that's associated with this energy use record.

### VehicleAssetEmssnSrcId

- **Field API Name:** `ssot__VehicleAssetEmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The vehicle asset emission source that's associated with this energy use record.
