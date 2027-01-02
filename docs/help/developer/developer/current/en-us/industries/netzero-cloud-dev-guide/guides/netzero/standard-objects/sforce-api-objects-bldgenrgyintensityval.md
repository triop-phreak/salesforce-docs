---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12394e94fd706b07289892f88a459b97d71158252236e9409d50739e51b654ff
title: BldgEnrgyIntensityVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-bldgenrgyintensityval.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-bldgenrgyintensityval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b9ca67a209932f15ad4ef4e41017aea8eeb173c00ab5957949a80bc48a2fe1
products:
  - Net Zero
---

# BldgEnrgyIntensityVal

Represents the calculated average energy intensity for an individual fuel type across a set of buildings. Each record stores the fuel use intensity as a function of the floor area of the occupied space of that building. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnnualIntensityValueInKwhM2

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual building energy consumption intensity of the selected fuel type for a year in kWh per square meter.

### AnnualIntensityValueInKwhSqft

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual building energy consumption intensity of the selected fuel type for a year in kWh per square foot.

### BuildingEnergyIntensityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent building energy intensity record for this intensity value record. This is a relationship field.
-   **Relationship Name**: BuildingEnergyIntensity
-   **Relationship Type**: Lookup
-   **Refers To**: BldgEnrgyIntensity

### EnergyUseRecordCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of energy use records used to calculate the building energy intensity value.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the emissions factor.

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of fuel for this intensity value record.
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
    -   `Steam`

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record is locked for editing.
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
-   **Description**: The name of the record.

### NumberOfDaysUsedForCalc

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of days between the averaging window start date and end date that contained energy use data, which is used to calculate the building energy intensity.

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [BldgEnrgyIntensityValFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BldgEnrgyIntensityValHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





