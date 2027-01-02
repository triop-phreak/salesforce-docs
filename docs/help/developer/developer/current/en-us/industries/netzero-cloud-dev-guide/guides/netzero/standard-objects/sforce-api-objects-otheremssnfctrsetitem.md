---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f133a5ab79d53b9c4bf00c7159f9b146d985212de0d08dff7945485565b37d0
title: OtherEmssnFctrSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-otheremssnfctrsetitem.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-otheremssnfctrsetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3eb7abfd9612141f35a435daafbdd3f533038318daf9c1b859507d26b36e2610
products:
  - Net Zero
---

# OtherEmssnFctrSetItem

Represents the individual entries for emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalorificValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The calorific value of the fuel source.

### CalorificValueUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the calorific value of the fuel source.
-   **Default value**: `KWH_PER_M3`
-   **Possible values**:

    -   `KWH_PER_L`—kWh/L
    -   `KWH_PER_M3`—kWh/m3
    -   `KWH_PER_SCF`—kWh/scf
    -   `MMBTU_PER_GAL`—MMBtu/gal
    -   `MMBTU_PER_SCF`—MMBtu/scf

### Ch4EmissionFactor

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions factor for petroleum fuel source.

### Ch4EmissionFactorUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the CH4 emissions factor.
-   **Possible values**:

    -   `G_PER_KL`—g/kl
    -   `G_PER_KM`—g/km
    -   `G_PER_KWH`—g/kWh
    -   `G_PER_L`—g/L
    -   `G_PER_MILES`—g/mile
    -   `G_PER_MMBTU`—g/MMBtu
    -   `G_PER_US_GAL`—g/US gal
    -   `KG_PER_GJ`—kg/GJ
    -   `KG_PER_KL`—kg/kl
    -   `KG_PER_KM`—kg/km
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_L`—kg/L
    -   `KG_PER_MILES`—kg/mile
    -   `KG_PER_MJ`—kg/MJ
    -   `KG_PER_MMBTU`—kg/MMBtu
    -   `KG_PER_US_GAL`—kg/US gal

### Co2EmissionFactor

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions factor for petroleum fuel sources.

### Co2EmissionFactorUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the CO2 emissions factor.
-   **Possible values**:

    -   `G_PER_KL`—g/kl
    -   `G_PER_KM`—g/km
    -   `G_PER_KWH`—g/kWh
    -   `G_PER_L`—g/L
    -   `G_PER_MILES`—g/mile
    -   `G_PER_MMBTU`—g/MMBtu
    -   `G_PER_US_GAL`—g/US gal
    -   `KG_PER_GJ`—kg/GJ
    -   `KG_PER_KL`—kg/kl
    -   `KG_PER_KM`—kg/km
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_L`—kg/L
    -   `KG_PER_MILES`—kg/mile
    -   `KG_PER_MJ`—kg/MJ
    -   `KG_PER_MMBTU`—kg/MMBtu
    -   `KG_PER_US_GAL`—kg/US gal

### Co2eEmissionFactorInTco2eGj

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CO2-equivalent emissions factor that's calculated in tonnes of CO2-equivalent emissions per gigajoule (GJ).

### Co2eEmissionFactorInTco2eMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CO2 equivalent emissions factor that's calculated from CO2, CH4, and N2O emissions factors

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the emissions factor.

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of fuel associated with this emissions factor record. For custom fuels, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the FuelType object_; for example, ftPackage_custom_wood, else this value is custom\__DeveloperName of the FuelType object_; for example, custom_wood.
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
    -   `JetFuel`—Jet Fuel
    -   `Kerosene`
    -   `LightOil`—Light Oil
    -   `LiquidNaturalGasLNG`—Liquefied Natural Gas (LNG)
    -   `NaturalGas`—Natural Gas
    -   `Propane`
    -   `Steam`

### FuelTypeRefId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: This field is available in API version 57.0 and later. This field is a relationship field.
-   **Relationship Name**: FuelTypeRef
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

### N2oEmissionFactor

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions factor for petroleum fuel sources.

### N2oEmissionFactorUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the N2O emissions factor.
-   **Possible values**:

    -   `G_PER_KL`—g/kl
    -   `G_PER_KM`—g/km
    -   `G_PER_KWH`—g/kWh
    -   `G_PER_L`—g/L
    -   `G_PER_MILES`—g/mile
    -   `G_PER_MMBTU`—g/MMBtu
    -   `G_PER_US_GAL`—g/US gal
    -   `KG_PER_GJ`—kg/GJ
    -   `KG_PER_KL`—kg/kl
    -   `KG_PER_KM`—kg/km
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_L`—kg/L
    -   `KG_PER_MILES`—kg/mile
    -   `KG_PER_MJ`—kg/MJ
    -   `KG_PER_MMBTU`—kg/MMBtu
    -   `KG_PER_US_GAL`—kg/US gal

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### ParentEmissionFactorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The name of the parent emissions factor. This is a relationship field.
-   **Relationship Name**: ParentEmissionFactor
-   **Relationship Type**: Lookup
-   **Refers To**: OtherEmssnFctrSet

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record that's associated with the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Relationship Type**: Lookup
-   **Refers To**: ReferenceDataLoadLog

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

### SuppliedEmissionsFactor

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 equivalent emissions factor provided by the vendor to override the CO2e emissions factor that’s calculated using the CO2, CH4, and N2O emission values.

### SuppliedEmissionsFactorUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the supplied emissions factor value. For custom fuel unit of measure, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the SustainabilityUom object_; for example, ftPackage_custom_bundle, else this value is custom\__DeveloperName of the SustainabilityUom object_; for example, custom_bundle.
-   **Possible values**:

    -   `G_PER_KM`—g/km
    -   `G_PER_KWH`—g/kWh
    -   `G_PER_L`—g/L
    -   `G_PER_MILES`—g/mile
    -   `G_PER_MMBTU`—g/MMBtu
    -   `G_PER_US_GAL`—g/US gal
    -   `KG_PER_GJ`—kg/GJ
    -   `KG_PER_KM`—kg/km
    -   `KG_PER_KWH`—kg/kWh
    -   `KG_PER_L`—kg/L
    -   `KG_PER_MILES`—kg/mile
    -   `KG_PER_MJ`—kg/MJ
    -   `KG_PER_MMBTU`—kg/MMBtu
    -   `KG_PER_US_GAL`—kg/US gal
    -   `TONNES_PER_GJ`—tonnes/GJ
    -   `TONNES_PER_KL`—tonnes/kl
    -   `TONNES_PER_KWH`—tonnes/kWh
    -   `TONNES_PER_L`—tonnes/L
    -   `TONNES_PER_MMBTU`—tonnes/MMBtu
    -   `TONNES_PER_MWH`—tonnes/MWh

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [OtherEmssnFctrSetItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [OtherEmssnFctrSetItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





