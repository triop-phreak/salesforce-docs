---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c88164e4f36c75b9dc8ff10668e449feb10c47fcc6c0abdc88aeca79e8141fa
title: FuelTypeSustnUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/tooling-objects/tooling-api-objects-fueltypesustnuom.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/tooling-api-objects-fueltypesustnuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf614b25b92fc86b1eea43b8afc4dcacade2f04298d677fc0effc21071cb21df
products:
  - Net Zero
---

# FuelTypeSustnUom

Represents a mapping between the additional fuel types and their corresponding unit of measure values defined by a customer. This object is available in API version 57.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name for the FuelTypeSustnUom object. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The name of the fuel type that's mapped to the unit of measure. For custom fuels, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the FuelType object_; for example, ftPackage_custom_wood, else this value is custom\__DeveloperName of the FuelType object_; for example, custom_wood.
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
-   **Description**: The language of the FuelTypeSustnUom.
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
-   **Description**: Label for the FuelTypeSustnUom.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME` notation.

    The namespace prefix can have one of the following values:

    -   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
    -   In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### UnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The name for the unit of measure that's mapped to the fuel type. For custom fuel unit of measure, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the SustainabilityUom object_; for example, ftPackage_custom_bundle, else this value is custom\__DeveloperName of the SustainabilityUom object_; for example, custom_bundle.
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

