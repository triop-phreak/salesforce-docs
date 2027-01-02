---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6913f3fb9fbb99c8aa8320f2259ea805163268c3777e3b8bd262ff8ba41b0060
title: GeneratedWaste
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-generatedwaste.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-generatedwaste.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59b4c30e92cc42cef93643ca69fa2c8fdc6a93fb3bacc8c452ec33acd771d6cc
products:
  - Net Zero
---

# GeneratedWaste

Represents the information on the waste generated in operations, the waste generated while treating end-of-life products that were sold, and so on. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CrbnEmssnScopeAlloc

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The allocation of scope emissions that override the scope allocation defined for the waste type and the disposal type.
-   **Possible values**:

    -   `SCP3EndLifeTreatSoldProducts`—Scope 3 End-of-Life Treatment of Sold Products
    -   `SCP3WasteGeneratedInOperations`—Scope 3 Waste Generated In Operations
    -   `Scope1`—Scope 1

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**:

### DisposalSiteType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of disposal site. The emissions from waste disposal are considered as scope 3 emissions when you select Offsite and as scope 1 emissions when you select Onsite.
-   **Possible values**:

    -   `Offsite`
    -   `Onsite`

### DisposalType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the method used to remove waste from the environment after it has been collected and processed.
-   **Possible values**:

    -   `Anaerobically Digested (Dry Digestate with Curing)`
    -   `Anaerobically Digested (Wet Digestate with Curing)`
    -   `Combusted`
    -   `Composted`
    -   `Landfilled`
    -   `Recycled`
    -   `Other Disposal Operations`
    -   `Other Recovery Operations`
    -   `Prepared for Reuse`

### DisposedWasteQtyUnitRefId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The custom disposed waste quantity unit of measure that's associated with the generated waste. This field is a relationship field.
-   **Relationship Name**: DisposedWasteQtyUnitRef
-   **Refers To**: SustainabilityUom

### DisposedWasteQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**:

### DisposedWasteQuantityUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The unit of measure of the disposed waste quantity.
-   **Default value**: `KG`
-   **Possible values**:

    -   `KG`—kg
    -   `LB`—lb
    -   `LONG_TON`—Long Ton
    -   `METRIC_TONNE`—Metric Tonne
    -   `SHORT_TON`—Short Ton

### DisposedWasteQuantityinTonnes

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The quantity of disposed waste in tonnes that’s calculated based on the disposed waste quantity and disposed waste quantity unit.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the waste-related data is sent for reporting.

### IsHazardous

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the waste material is hazardous (true) or not (false).
-   **Default value**: `false`

### IsRadioactive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the waste material is radioactive (true) or not (false).
-   **Default value**: `false`

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**:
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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Scope1EmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions from associated stationary assets for waste that’s disposed onsite.

### Scope3CrbnFtprntId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 carbon footprint record associated with this generated waste record. This specified record is used to aggregate scope 3 waste-related emissions and the other scope 3 emissions. This is a relationship field.
-   **Relationship Name**: Scope3CrbnFtprnt
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3CrbnFtprnt

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 emissions source record associated with the waste related to non-stationary assets, such as waste related to the end-of-life treatment of sold products. This is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### Scp3DnstrmEndLifeSoldPrdct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 3 downstream emissions from the end-of-life treatment of sold products. This value is calculated based on the waste associated with scope 3 emissions source.

### Scp3UpstrmWstGenInOper

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 3 upstream emissions from the waste generated in operations. This value is calculated based on the waste associated with the stationary asset environmental source that’s disposed offsite.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the waste-related data is sent for reporting.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset environmental source record associated with the waste related to stationary assets, such as the waste generated in operations. This is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### SuplScope1EmissionsInTco2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 1 emissions value that’s added to the total scope 1 emissions.

### SuplScp3DnstrmEndLifeSoldPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental downstream scope 3 emissions from the end-of-life treatment of sold products. This value is added to the total scope 3 downstream emissions from the end-of-life treatment of sold products.

### SuplScp3UpstrmWstGenInOper

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental upstream scope 3 emissions from the waste generated in operations. This value is added to the total scope 3 upstream emissions from waste generated in operations.

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier associated with this generated waste record. This is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### WasteFootprintId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The waste footprint record associated with this generated waste record. This value is used to aggregate the waste quantity and the waste-related emissions data. This is a relationship field.
-   **Relationship Name**: WasteFootprint
-   **Relationship Type**: Lookup
-   **Refers To**: WasteFootprint

### WasteType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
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

### WstDispoEmssnFctrId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The waste disposal emissions factor set record that's used to calculate emissions based on the waste type and disposal type. This is a relationship field.
-   **Relationship Name**: WstDispoEmssnFctr
-   **Relationship Type**: Lookup
-   **Refers To**: WstDispoEmssnFctrSet

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GeneratedWasteChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [GeneratedWasteFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [GeneratedWasteHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [GeneratedWasteShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

