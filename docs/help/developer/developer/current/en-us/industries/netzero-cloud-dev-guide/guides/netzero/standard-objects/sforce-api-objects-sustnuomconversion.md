---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43e9829c534eab47de38abba813e4d3c4849e06c2b43c4cf656a17866714a508
title: SustnUomConversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustnuomconversion.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustnuomconversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83a5abe2379ae69f62236ec89c7797c4ceaec737cfb1b58db03f53a03a68dd3d
products:
  - Net Zero
---

# SustnUomConversion

Represents information about the unit of measure conversion for the additional fuel types defined by a customer. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConversionFactor

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The conversion factor that's used to convert values from one unit of measure to another for the fuel type.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the record.

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The name of the fuel type. For custom fuels, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the FuelType object_; for example, ftPackage_custom_wood, else this value is custom\__DeveloperName of the FuelType object_; for example, custom_wood.
-   **Possible values**:

    -   `AutogasLPG`—Autogas/LPG
    -   `Biodiesel`
    -   `Biomass`
    -   `CityGas`—City Gas
    -   `CompressedNaturalGasCNG`—Compressed Natural Gas (CNG)
    -   `Cooling`
    -   `Diesel`
    -   `Electricity`
    -   `Ethanol`
    -   `FuelOil`—Fuel Oil
    -   `Gasoline`
    -   `Heat`
    -   `HeavyOil`—Heavy Oil
    -   `ITElectricity`—IT Electricity
    -   `JetFuel`—Jet Fuel
    -   `Kerosene`
    -   `LightOil`—Light Oil
    -   `LiquidNaturalGasLNG`—Liquefied Natural Gas (LNG)
    -   `MobileDiesel`—Mobile Diesel
    -   `NaturalGas`—Natural Gas
    -   `Propane`
    -   `Refrigerant`
    -   `Steam`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language associated with this record.
-   **Possible values**:

    -   `da`—Danish
    -   `de`—German
    -   `en_US`—English
    -   `es`—Spanish
    -   `es_MX`—Spanish (Mexico)
    -   `fi`—Finnish
    -   `fr`—French
    -   `it`—Italian
    -   `ja`—Japanese
    -   `ko`—Korean
    -   `nl_NL`—Dutch
    -   `no`—Norwegian
    -   `pt_BR`—Portuguese (Brazil)
    -   `ru`—Russian
    -   `sv`—Swedish
    -   `th`—Thai
    -   `zh_CN`—Chinese (Simplified)
    -   `zh_TW`—Chinese (Traditional)

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The label assigned to this object.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object. Limit: 15 characters.

### SourceUom

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The source unit of measure for the fuel type. For custom fuel unit of measure, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the SustainabilityUom object_; for example, ftPackage_custom_bundle, else this value is custom\__DeveloperName of the SustainabilityUom object_; for example, custom_bundle.
-   **Possible values**:

    -   `1000m3`—1000 m3
    -   `GJ`
    -   `GWh`
    -   `Kiloliters`
    -   `Liters`
    -   `MJ`
    -   `MMBtu`
    -   `MWh`
    -   `Therms`
    -   `Tonnes`
    -   `UkGallons`—UK Gallons
    -   `UsGallons`—US Gallons
    -   `ccf`
    -   `kG`—kg
    -   `kWh`
    -   `kcal`
    -   `lbs`
    -   `longTons`—long tons
    -   `m3`
    -   `shortTons`—short tons

### TargetUom

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The target unit of measure for the fuel type. For custom fuel unit of measure, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the SustainabilityUom object_; for example, ftPackage_custom_bundle, else this value is custom\__DeveloperName of the SustainabilityUom object_; for example, custom_bundle.
-   **Possible values**:

    -   `1000m3`—1000 m3
    -   `GJ`
    -   `GWh`
    -   `Kiloliters`
    -   `Liters`
    -   `MJ`
    -   `MMBtu`
    -   `MWh`
    -   `Therms`
    -   `Tonnes`
    -   `UkGallons`—UK Gallons
    -   `UsGallons`—US Gallons
    -   `ccf`
    -   `kG`—kg
    -   `kWh`
    -   `kcal`
    -   `lbs`
    -   `longTons`—long tons
    -   `m3`
    -   `shortTons`—short tons

