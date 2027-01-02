---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a81e0451e53da4d572966bc8ae2cf49ce834a35b7392dc0db4c743e529561e4
title: CrbnEmssnScopeAllocVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-crbnemssnscopeallocval.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbnemssnscopeallocval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25181dbacf7d3c4736420ec99a2b0223dc7b4dee4da32939712ab0305f65cea8
products:
  - Net Zero
---

# CrbnEmssnScopeAllocVal

Represents the scope allocation by fuel type. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CrbnEmssnScopeAllocId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent carbon emissions scope allocation record for this allocation value record. This is a relationship field.
-   **Relationship Name**: CrbnEmssnScopeAlloc
-   **Relationship Type**: Lookup
-   **Refers To**: CrbnEmssnScopeAlloc

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The fuel type for this allocation value record. For custom fuels, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the FuelType object_; for example, ftPackage_custom_wood, else this value is custom\__DeveloperName of the FuelType object_; for example, custom_wood.
-   **Possible values**:

    -   `CityGas`—City Gas
    -   `Cooling`
    -   `Diesel`
    -   `Electricity`
    -   `FuelOil`—Fuel Oil
    -   `Heat`
    -   `HeavyOil`—Heavy Oil
    -   `Kerosene`
    -   `LightOil`—Light Oil
    -   `LiquidNaturalGasLNG`—Liquid Natural Gas (LNG)
    -   `NaturalGas`—Natural Gas
    -   `Propane`
    -   `Refrigerant`
    -   `Steam`

### FuelTypeAllocation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The GHG protocol scope for the selected fuel type.
-   **Possible values**:

    -   `SCOPE1`—Scope 1
    -   `SCOPE2`—Scope 2
    -   `SCOPE3Downstream`—Scope 3 Downstream
    -   `SCOPE3DownstreamLeasedAssets`—Scope 3 Downstream Leased Assets
    -   `SCOPE3EmpComut`—Scope 3 Employee Commuting
    -   `SCOPE3Franchises`—Scope 3 Franchises
    -   `SCOPE3Investments`—Scope 3 Investments
    -   `SCOPE3Upstream`—Scope 3 Upstream
    -   `SCOPE3UseOfSoldProducts`—Scope 3 Use of Sold Products
    -   `SCP3CptlGoods`—Scope 3 Capital Goods
    -   `SCP3EndLifeTreatSoldProducts`—Scope 3 End-of-Life Treatment of Sold Products
    -   `SCP3FuelEnergyRelatedActv`—Scope 3 Fuel and Energy-Related Activities
    -   `SCP3ProcessingSoldPrdct`—Scope 3 Processing of Sold Products
    -   `SCP3PurchGoodsServices`—Scope 3 Purchased Goods and Services
    -   `SCP3UpstrmLsdAst`—Scope 3 Upstream Leased Assets
    -   `SCP3WasteGeneratedInOperations`—Scope 3 Waste Generated In Operations

### CrbnEmssnScopeAllocValFuelTypeRefId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: This field is available in API version 57.0 and later. This field is a relationship field.
-   **Relationship Name**: CrbnEmssnScopeAllocValFuelTypeRef
-   **Relationship Type**: Lookup
-   **Refers To**: FuelType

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
-   **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CrbnEmssnScopeAllocValFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CrbnEmssnScopeAllocValHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





