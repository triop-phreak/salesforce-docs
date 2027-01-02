---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1110b5d9642ff944cf50dd53199175909b0dd0914998562ea2e4284342c95e94
title: EnergyAttrCreditDstr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-energyattrcreditdstr.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-energyattrcreditdstr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8971e448d0b3818b306c16a6dd86262d90fc517b547e65892458cf3b919910cf
products:
  - Net Zero
---

# EnergyAttrCreditDstr

Represents a junction between energy attribute credits and stationary asset energy use indicating the quantity of credits distributed for a specific energy use. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocationDate

-   **Type**: dateTime
-   **Properties**: Defaulted on create, Filter, Nillable, Sort
-   **Description**: The date when the energy attribute certificate credit was allocated.

### CleanEnergyType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The clean energy type associated with this energy attribute certificate distribution.
-   **Possible values**:

    -   `Biomass`
    -   `Geothermal`
    -   `Solar`
    -   `Wind`

### EnergyAttrCertCreditId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The energy attribute certificate credit record that's associated with the energy attribute certificate distribution. This field is a relationship field.
-   **Relationship Name**: EnergyAttrCertCredit
-   **Relationship Type**: Lookup
-   **Refers To**: EnergyAttrCertCredit

### EnrgyAttrCrAllocCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cost of the energy attribute certificate credits that were allocated for the stationary asset energy use records.

### EnrgyAttrCreditsAlloc

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The energy attribute certificate credits that were allocated for the stationary asset energy use records in kWh.

### EnrgyAttrCreditsUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the energy attribute certificate credits.
-   **Default value**: `Mwh`
-   **Possible values**:

    -   `Kwh`—kWh
    -   `Mwh`—MWh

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
-   **Description**: The name of the energy attribute certificate distribution.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### StnryAssetEnergyUseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The stationary asset energy use record that's associated with the energy attribute certificate distribution. This field is a relationship field.
-   **Relationship Name**: StnryAssetEnergyUse
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnrgyUse

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EnergyAttrCreditDstrChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [EnergyAttrCreditDstrFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EnergyAttrCreditDstrHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EnergyAttrCreditDstrShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

