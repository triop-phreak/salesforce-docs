---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16ad24fbb9d3795e10362447f481b63e0c1fd94b80270ab2e255b405e0811146
title: StnryAssetCrbnFtprntItm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-stnryassetcrbnftprntitm.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetcrbnftprntitm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e505f306b18ce71d7bcdadbe5ee99586dd78d95d95a8f7e4a4f3cda845d7e13
products:
  - Net Zero
---

# StnryAssetCrbnFtprntItm

Represents the total tCO₂e emissions of individual fuel types, which are the child records of the stationary asset carbon footprint record. This object is available in API version 54.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Fields

### EnergyIntensityVariancePct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage difference of energy consumption intensity between the current year and the previous year for the fuel type of the carbon footprint item.

### EnrgyCnsmpIntensityInKwhM2

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The energy consumption intensity of the selected fuel type in kWh per square meter. This value is calculated based on the fuel type’s energy consumption intensity as a function of the parent carbon footprint record’s occupied floor area.

### EnrgyCnsmpIntensityInKwhSqft

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The energy consumption intensity of the selected fuel type in kWh per square foot. This value is calculated based on the fuel type’s energy consumption intensity as a function of the parent carbon footprint record’s occupied floor area.

### FuelType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The fuel type for this carbon footprint item record. For custom fuels, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the FuelType object_; for example, ftPackage_custom_wood, else this value is custom\__DeveloperName of the FuelType object_; for example, custom_wood.
-   **Possible values**:

    -   `CityGas`—City Gas
    -   `Cooling`
    -   `Diesel`
    -   `Electricity`
    -   `FuelOil`—Fuel Oil
    -   `Heat`
    -   `HeavyOil`—Heavy Oil
    -   `ITElectricity`—IT Electricity
    -   `Kerosene`
    -   `LightOil`—Light Oil
    -   `LiquidNaturalGasLNG`—Liquid Natural Gas (LNG)
    -   `NaturalGas`—Natural Gas
    -   `Propane`
    -   `Refrigerant`
    -   `Steam`

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates that the stationary asset carbon footprint item record and the associated energy use records are locked for editing.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of this stationery asset carbon footprint item record.

### ParentCarbonFootprintId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The parent carbon footprint record for this carbon footprint item record. This is a relationship field.
-   **Relationship Name**: ParentCarbonFootprint
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetCrbnFtprnt

### PrevYearCarbonFootprintItemId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The previous year’s carbon footprint item record for the selected fuel type. This is a relationship field.
-   **Relationship Name**: PrevYearCarbonFootprintItem
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetCrbnFtprntItm

### PrevYrEnrgyIntensityKwhM2

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The consumption intensity of the selected fuel type for the previous year in kWh per square meter. This value is calculated based on the fuel type’s energy consumption intensity as a function of the parent carbon footprint record’s occupied floor area.

### PrevYrEnrgyIntensityKwhSqft

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The consumption intensity of the selected fuel type for the previous year in kWh per square foot. This value is calculated based on the fuel type’s energy consumption intensity as a function of the parent carbon footprint record’s occupied floor area.

### TotEmssnUseMktBsdMthd

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total emissions for the carbon footprint item calculated using the market-based emissions factors.

### TotalEmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: ​​The total emissions for this carbon footprint item record in metric tonnes of carbon dioxide equivalent.

### TotalEnergyConsumptionInGj

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total energy consumption for this carbon footprint item record in gigajoules.

### TotalEnergyConsumptionInKwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total energy consumption for this carbon footprint item record in kWh.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [StnryAssetCrbnFtprntItmChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 65.0)

    - : Change events are available for the object.

- [StnryAssetCrbnFtprntItmFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [StnryAssetCrbnFtprntItmHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





