---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f99b54d9341c4225fb1258b55d44eba756f7e0ff7f6a458bdb15b3d0eeac37
title: Stnry Asset Crbn Ftprnt Itm DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stnryassetcrbnftprntitmdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetcrbnftprntitmdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c82d68f8c1a261ee2da9ed0f0e78313be2cfc585d9cd9f7d4ded11019f39abca
products:
  - Data 360
---
# Stnry Asset Crbn Ftprnt Itm DMO

Represents the carbon emissions of a stationary asset for a specific period.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `StnryAssetCrbnFtprntItm_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentCarbonFootprintId** has a FOREIGNKEY relationship with the [Stationary Asset Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetcarbonfootprintdmo-dmo.md) `Id` field.
- **PrevYearCarbonFootprintItemId** has a FOREIGNKEY relationship with the [Stnry Asset Crbn Ftprnt Itm DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stnryassetcrbnftprntitmdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnergyIntensityVariancePct](#energyintensityvariancepct)
- [EnrgyCnsmpIntensityInKwhM2Qty](#enrgycnsmpintensityinkwhm2qty)
- [EnrgyCnsmpIntensityInKwhSqftQty](#enrgycnsmpintensityinkwhsqftqty)
- [FuelType](#fueltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [KQ_ParentCarbonFootprintId](#kq_parentcarbonfootprintid)
- [KQ_PrevYearCarbonFootprintItemId](#kq_prevyearcarbonfootprintitemid)
- [ParentCarbonFootprintId](#parentcarbonfootprintid)
- [PrevYearCarbonFootprintItemId](#prevyearcarbonfootprintitemid)
- [PrevYrEnrgyIntensityKwhM2Qty](#prevyrenrgyintensitykwhm2qty)
- [PrevYrEnrgyIntensityKwhSqftQty](#prevyrenrgyintensitykwhsqftqty)
- [StnryAssetCrbnFtprntItmName](#stnryassetcrbnftprntitmname)
- [TotalEmissionsInTco2eQty](#totalemissionsintco2eqty)
- [TotalEnergyConsumptionInGjQty](#totalenergyconsumptioningjqty)
- [TotalEnergyConsumptionInKwhQty](#totalenergyconsumptioninkwhqty)
- [TotEmssnUseMktBsdMthdQty](#totemssnusemktbsdmthdqty)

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

### EnergyIntensityVariancePct

- **Field API Name:** `EnergyIntensityVariancePct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage difference in energy consumption intensity between the current year and the previous year for the fuel type of the carbon footprint item.

### EnrgyCnsmpIntensityInKwhM2Qty

- **Field API Name:** `EnrgyCnsmpIntensityInKwhM2Qty__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of the fuel type, in kilowatt-hours per square meter (kWh/m²). This value is calculated from the fuel type's energy consumption and the occupied floor area of the parent carbon footprint.

### EnrgyCnsmpIntensityInKwhSqftQty

- **Field API Name:** `EnrgyCnsmpIntensityInKwhSqftQty__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of the fuel type, in kilowatt-hours per square foot (kWh/sqft). This value is calculated from the fuel type's energy consumption and the occupied floor area of the parent carbon footprint.

### FuelType

- **Field API Name:** `FuelType__c`
- **Data Type:** TEXT
- **Description:** The type of fuel that the carbon footprint item is for.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the stationary asset carbon footprint item record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the carbon footprint item record and its associated energy use records are locked for editing.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentCarbonFootprintId

- **Field API Name:** `KQ_ParentCarbonFootprintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCarbonFootprintId

### KQ_PrevYearCarbonFootprintItemId

- **Field API Name:** `KQ_PrevYearCarbonFootprintItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrevYearCarbonFootprintItemId

### ParentCarbonFootprintId

- **Field API Name:** `ParentCarbonFootprintId__c`
- **Data Type:** TEXT
- **Description:** The parent carbon footprint record that the carbon footprint item belongs to.

### PrevYearCarbonFootprintItemId

- **Field API Name:** `PrevYearCarbonFootprintItemId__c`
- **Data Type:** TEXT
- **Description:** The carbon footprint item for the same fuel type in the previous year.

### PrevYrEnrgyIntensityKwhM2Qty

- **Field API Name:** `PrevYrEnrgyIntensityKwhM2Qty__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of the fuel type for the previous year, in kilowatt-hours per square meter (kWh/m²). This value is calculated from the fuel type's energy consumption and the occupied floor area of the parent carbon footprint.

### PrevYrEnrgyIntensityKwhSqftQty

- **Field API Name:** `PrevYrEnrgyIntensityKwhSqftQty__c`
- **Data Type:** DOUBLE
- **Description:** The energy consumption intensity of the fuel type for the previous year, in kilowatt-hours per square foot (kWh/sqft). This value is calculated from the fuel type's energy consumption and the occupied floor area of the parent carbon footprint.

### StnryAssetCrbnFtprntItmName

- **Field API Name:** `StnryAssetCrbnFtprntItmName__c`
- **Data Type:** TEXT
- **Description:** The name of the stationary asset carbon footprint item record.

### TotalEmissionsInTco2eQty

- **Field API Name:** `TotalEmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The total emissions of the carbon footprint item, in metric tonnes of carbon dioxide equivalent (tCO2e).

### TotalEnergyConsumptionInGjQty

- **Field API Name:** `TotalEnergyConsumptionInGjQty__c`
- **Data Type:** DOUBLE
- **Description:** The total energy consumption of the carbon footprint item, in gigajoules (GJ).

### TotalEnergyConsumptionInKwhQty

- **Field API Name:** `TotalEnergyConsumptionInKwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The total energy consumption of the carbon footprint item, in kilowatt-hours (kWh).

### TotEmssnUseMktBsdMthdQty

- **Field API Name:** `TotEmssnUseMktBsdMthdQty__c`
- **Data Type:** DOUBLE
- **Description:** The total emissions of the carbon footprint item, calculated using market-based emissions factors.
