---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30b338f63aa6aeb4e0987414ff4142fcf6a5c79e59e37ce06632f8da4cd0f09b
title: WasteFootprintItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-wastefootprintitem.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wastefootprintitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4a673180dd5ee5affdbf4295a027a01adc41361669dcf122b6a5b21008ac98e
products:
  - Net Zero
---

# WasteFootprintItem

Represents the volume by waste type and disposal type of aggregated waste generated either as part of operations or during the end- of- life of a product. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisposalType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `Anaerobically Digested (Dry Digestate with Curing)`
    -   `Anaerobically Digested (Wet Digestate with Curing)`
    -   `Combusted`
    -   `Composted`
    -   `Landfilled`
    -   `Recycled`

### DisposedWasteQuantityPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage difference of disposed waste quantity based on the waste type and disposal type.

### DisposedWasteQuantityinTonnes

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total quantity of disposed waste in tonnes. This value is calculated based on the waste type and disposal type.

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the waste footprint item record and the associated energy use records are locked for editing.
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

### ParentWasteFootprintId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent waste footprint record for this waste footprint item record. This is a relationship field.
-   **Relationship Name**: ParentWasteFootprint
-   **Relationship Type**: Lookup
-   **Refers To**: WasteFootprint

### WasteType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `Aluminum Cans`
    -   `Aluminum Ingot`
    -   `Asphalt Concrete`
    -   `Asphalt Shingles`
    -   `Beef`
    -   `Branches`
    -   `Bread`
    -   `CRT Displays`
    -   `Carpet`
    -   `Clay Bricks`
    -   `Concrete`
    -   `Copper Wire`
    -   `Corrugated Containers`
    -   `Dairy Products`
    -   `Desktop CPUs`
    -   `Dimensional Lumber`
    -   `Drywall`
    -   `Electronic Peripherals`
    -   `Fiberglass Insulation`
    -   `Flat-panel Displays`
    -   `Fly Ash`
    -   `Food Waste`
    -   `Food Waste (meat only)`
    -   `Food Waste (non-meat)`
    -   `Fruits and Vegetables`
    -   `Glass`
    -   `Grains`
    -   `Grass`
    -   `HDPE`
    -   `Hard-copy Devices`
    -   `LDPE`
    -   `LLDPE`
    -   `Leaves`
    -   `Magazines/Third-class mail`
    -   `Medium-density Fiberboard`
    -   `Mixed Electronics`
    -   `Mixed MSW (municipal solid waste)`
    -   `Mixed Metals`
    -   `Mixed Organics`
    -   `Mixed Paper (general)`
    -   `Mixed Paper (primarily from offices)`
    -   `Mixed Paper (primarily residential)`
    -   `Mixed Plastics`
    -   `Mixed Recyclables`
    -   `Newspaper`
    -   `Office Paper`
    -   `PET`
    -   `PLA`
    -   `PP`
    -   `PS`
    -   `PVC`
    -   `Phonebooks`
    -   `Portable Electronic Devices`
    -   `Poultry`
    -   `Steel Cans`
    -   `Textbooks`
    -   `Tires`
    -   `Vinyl Flooring`
    -   `Wood Flooring`
    -   `Yard Trimmings`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [WasteFootprintItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [WasteFootprintItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [WasteFootprintItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





