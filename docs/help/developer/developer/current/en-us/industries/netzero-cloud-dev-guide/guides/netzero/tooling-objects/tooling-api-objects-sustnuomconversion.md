---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd72ccc8a670b38f0f05fe4f95e682ff5e11b47daf06b9f13fc8b631e109c00b
title: SustnUomConversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/tooling-objects/tooling-api-objects-sustnuomconversion.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/tooling-api-objects-sustnuomconversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaad8379f91af98a7a72bca64ccb8e2da9b0cfe8fcd14561c4b373052fd8469a
products:
  - Net Zero
---

# SustnUomConversion

Represents information about the unit of measure conversion for the additional fuel types defined by a customer. This object is available in API version 57.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ConversionFactor

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The conversion factor that's used to convert values from one unit of measure to another for the fuel type.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name for the SustnUomConversion object. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The name of the fuel type.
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
-   **Description**: The language of the SustnUomConversion.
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

### ManageableState

-   **Type**: ManageableState enumerated list
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Indicates the manageable state of the specified component that is contained in a package:

    -   `beta`
    -   `deleted`
    -   `deprecated`
    -   `deprecatedEditable`
    -   `installed`
    -   `installedEditable`
    -   `released`
    -   `unmanaged`

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Label for the SustnUomConversion.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME` notation.

    The namespace prefix can have one of the following values:

    -   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
    -   In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### SourceUom

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The source unit of measure for the fuel type.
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
-   **Description**: The target unit of measure for the fuel type.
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

