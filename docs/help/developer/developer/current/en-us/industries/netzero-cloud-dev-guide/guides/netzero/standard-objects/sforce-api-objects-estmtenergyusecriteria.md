---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e961500e6ffafc94d7d038d85289153720f8e1e9e119ba0c131ef5e3671c9e0
title: EstmtEnergyUseCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-estmtenergyusecriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-estmtenergyusecriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d45225299ab946ff5e59f2594c833300d4fca66750de4719d1c07de1549954c
products:
  - Net Zero
---

# EstmtEnergyUseCriteria

Represents the criteria to generate estimated energy use records. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Condition

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The conditions that determine how to generate the energy use records.

### FillMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the method to generate the energy use records.
-   **Possible values**:

    -   `CurrentYearAverage`—Current Year Average
    -   `Manual`

### Frequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the frequency to generate the energy use records.
-   **Possible values**:

    -   `Monthly`

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of fuel consumed by the asset.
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

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### ObjectDeveloperName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the developer name of emissions environmental source object.
-   **Possible values**:

    -   `StnryAssetEnvrSrc`—Stationary Asset Environmental Source

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EstmtEnergyUseCriteriaChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [EstmtEnergyUseCriteriaHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [EstmtEnergyUseCriteriaOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [EstmtEnergyUseCriteriaShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

