---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ed271ffded338620c60b9c00b38852c0be0cc29f7ba06fb67b5fc85ea3a428d
title: WstDispoEmssnFctrSetItm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-wstdispoemssnfctrsetitm.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wstdispoemssnfctrsetitm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c631a614bd7592a267893e3c996afdd0809202b607d1ab970aac9bdce6686ce
products:
  - Net Zero
---

# WstDispoEmssnFctrSetItm

Represents the individual emissions factors for scope 3 waste handling based on the waste type and disposal type. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisposalType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of waste disposal.
-   **Possible values**:

    -   `Anaerobically Digested (Dry Digestate with Curing)`
    -   `Anaerobically Digested (Wet Digestate with Curing)`
    -   `Combusted`
    -   `Composted`
    -   `Landfilled`
    -   `Recycled`

### EmissionsFactorValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The emissions factor value to convert waste quantity into the corresponding emissions

### EmissionsFactorValueUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the emissions factor value.
-   **Possible values**:

    -   `KG_CO2E_PER_KG_WASTE_MATERIAL`—kg CO2e/kg Waste Material
    -   `LB_CO2E_PER_LB_WASTE_MATERIAL`—lb CO2e/lb Waste Material
    -   `TCO2E_PER_LONG_TON_WASTE_MATERIAL`—tCO2e/Long Ton Waste Material
    -   `TCO2E_PER_METRIC_TONNE_WASTE_MATERIAL`—tCO2e/Metric Tonne Waste Material
    -   `TCO2E_PER_SHORT_TON_WASTE_MATERIAL`—tCO2e/Short Ton Waste Material
    -   The default value is KG_CO2E_PER_KG_WASTE_MATERIAL.

### EmssnFctrTco2eTonneWstMtrl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The emissions factor value in tCO2e per tonne of waste material. This value is calculated based on the emissions factor value and the emissions factor value unit.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the emissions factor.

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

### ParentEmissionFactorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The name of the parent emissions factor. This is a relationship field.
-   **Relationship Name**: ParentEmissionFactor
-   **Relationship Type**: Lookup
-   **Refers To**: WstDispoEmssnFctrSet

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

### WasteType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of waste.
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



- [WstDispoEmssnFctrSetItmFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [WstDispoEmssnFctrSetItmHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





