---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f466dbe4ea7f520a68776af4827226d9e4dd8bb662749e6cc84d50c2d133562
title: OthrLifecyclEmssnFctrSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-othrlifecyclemssnfctrsetitem.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-othrlifecyclemssnfctrsetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0be364dcedca2782333093a2768673efaf3b297d4675c50ebb8d5c6fe6805188
products:
  - Net Zero
---

# OthrLifecyclEmssnFctrSetItem

Represents the individual emissions factor for a fuel used to calculate emissions that occur throughout its lifecycle, from extraction to end-of-life. This fuel is used in stationary and vehicle assets other than electricity. This object is available in API version 66.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The external identifier for the emissions factor.

### FuelType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The type of fuel associated with this emissions factor record. For custom fuels, if the NamespacePrefix exists then this value is {NamespacePrefix}\_custom\_{DeveloperName of the FuelType object}; for example, ftPackage_custom_wood, else this value is custom\_{DeveloperName of the FuelType object}; for example, custom_wood.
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
-   **Description**: The fuel type record related to the emissions factor. This field is a relationship field.
-   **Relationship Name**: FuelTypeRef
-   **Refers To**: FuelType

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**:

### ParentEmissionFactorId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The name of the parent emissions factor. This field is a relationship field.
-   **Relationship Name**: ParentEmissionFactor
-   **Relationship Type**: Master-detail
-   **Refers To**: OthrLifecyclEmssnFctrSet (the master object)

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record related to the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Refers To**: ReferenceDataLoadLog

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: "Indicates whether the emissions factor record can be locked from dataset updates. " The default value is `false`.
-   **Default value**: `false`

### TrnsmDstrCh4EmssnFctr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount of methane (CH4) released into the atmosphere for each unit of electricity transmitted and distributed.

### TrnsmDstrCh4EmssnFctrUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the amount of methane (CH4) released into the atmosphere for each unit of electricity transmitted and distributed.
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

### TrnsmDstrCo2EmssnFctr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount of carbon dioxide (CO2) released into the atmosphere for each unit of electricity transmitted and distributed.

### TrnsmDstrCo2EmssnFctrUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the amount of carbon dioxide (CO2) released into the atmosphere for each unit of electricity transmitted and distributed.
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

### TrnsmDstrCo2eEmssnKl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's calculated in metric tons of CO2-equivalent emissions per kiloliter (kl) for each unit of electricity transmitted and distributed.

### TrnsmDstrCo2eEmssnKm

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's calculated in metric tons of CO2-equivalent emissions per kilometer (Km) for each unit of electricity transmitted and distributed.

### TrnsmDstrCo2eEmssnMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's calculated in metric tons of CO2-equivalent emissions per mega watthour (MWh) for each unit of electricity transmitted and distributed.

### TrnsmDstrN2oEmssnFctr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount of nitrous oxide (N2O) released into the atmosphere for each unit of electricity transmitted and distributed.

### TrnsmDstrN2oEmssnFctrUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the amount of nitrous oxide (N2O) released into the atmosphere for each unit of electricity transmitted and distributed.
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

### TrnsmDstrSuplCo2eEmssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's provided by the vendor to override the CO2-equivalent emissions factor calculated for the electricity transmittion and distribution. The emissions factor value is calculated by using the CO2, CH4, and N2O emission values.

### TrnsmDstrSuplCo2eEmssnUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the carbon dioxide-equivalent (CO2-equivalent) emissions factor that's provided by the vendor to override the CO2-equivalent emissions factor calculated during the electricity transmittion and distribution.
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

### Well2TkCh4EmssnFctr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The methane (CH4) gas emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use. It excludes emissions during the use of the fuel.

### Well2TkCh4EmssnFctrUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for methane (CH4) gas emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use.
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

### Well2TkCo2EmssnFctr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide (CO2) gas emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use. It excludes emissions during the use of the fuel.

### Well2TkCo2EmssnFctrUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for carbon dioxide (CO2) gas emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use.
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

### Well2TkCo2eEmssnFctrKl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor calculated in metric tons of CO2-equivalent emissions per kiloliter (kl) for the fuel during the extraction, production, processing, and transportation of the fuel to make it ready to use. It excludes emissions during the use of the fuel.

### Well2TkCo2eEmssnFctrKm

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor calculated in metric tons of CO2-equivalent emissions per kilometer (Km) for the fuel during the extraction, production, processing, and transportation of the fuel to make it ready to use. It excludes emissions during the use of the fuel.

### Well2TkCo2eEmssnFctrMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor calculated in metric tons of CO2-equivalent emissions per mega watthour (MWh) for the fuel during the extraction, production, processing, and transportation of the fuel to make it ready to use. It excludes emissions during the use of the fuel.\`

### Well2TkN2oEmssnFctr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The nitrous oxide (N2O) gas emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use. It excludes emissions during the use of the fuel.

### Well2TkN2oEmssnFctrUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for nitrous oxide (N2O) gas emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use.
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

### Well2TkSuplCo2eEmssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide (CO2) emitted during production, transportation, and distribution of a fuel.

### Well2TkSuplCo2eEmssnUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the carbon dioxide (CO2) emitted during production, transportation, and distribution of a fuel.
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

### Well2TkTrnsmCh4Emssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The methane (CH4) emitted during production, transportation and distribution of a fuel.

### Well2TkTrnsmCh4EmssnUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the methane (CH4) emitted during the production, transportation, and distribution of a fuel.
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

### Well2TkTrnsmCo2Emssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide (CO2) emitted during production, transportation, and distribution of a fuel.

### Well2TkTrnsmCo2EmssnUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the carbon dioxide (CO2) emitted during production, transportation, and distribution of a fuel.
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

### Well2TkTrnsmCo2eEmssnKl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's calculated in metric tons of CO2-equivalent emissions per kiloliter (kl) during production, transportation, and distribution of a fuel.

### Well2TkTrnsmCo2eEmssnKm

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's calculated in metric tons of CO2-equivalent emissions per kilometer (Km) during production, transportation, and distribution of a fuel.

### Well2TkTrnsmCo2eEmssnMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's calculated in metric tons of CO2-equivalent emissions per mega watthour (MWh) during production, transportation, and distribution of a fuel.

### Well2TkTrnsmN2oEmssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The nitrous oxide (N2O) emitted during production, transportation, and distribution of a fuel.

### Well2TkTrnsmN2oEmssnUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the nitrous oxide (N2O) emitted during production, transportation, and distribution of a fuel.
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

### Well2TkTrnsmSuplCo2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon dioxide-equivalent (CO2-equivalent) emissions factor that's provided by the vendor to override the CO2-equivalent emissions factor calculated for the production, transportation, and distribution of a fuel. The emissions factor value is calculated by using the CO2, CH4, and N2O emission values.

### Well2TkTrnsmSuplCo2eUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of measure for the carbon dioxide-equivalent (CO2-equivalent) emissions factor that's provided by the vendor to override the CO2-equivalent emissions factor calculated for the production, transportation, and distribution of a fuel.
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

- [OthrLifecyclEmssnFctrSetItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [OthrLifecyclEmssnFctrSetItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





