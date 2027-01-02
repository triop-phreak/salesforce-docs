---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1682ff1289d485e3d5425696418b0b0d100253574b86b6f05dc904bd8a390212
title: InStoreLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_instorelocation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_instorelocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e462e33a2fcf6b4d1e22c457eda4974bf9b1eabfddcc2ee80a1fc0bbaefde674
products:
  - Consumer Goods
---
# InStoreLocation

Create locations within a retail store’s layout such as aisles, shelves, or backrooms.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Category of similar in-store location types across a store group. Possible values are: Aisle Backroom Endcap

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the in-store location.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date for the secondary placement.

### FixtureType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines the fixture type of the secondary placement.

Possible values are:

-   `Freezer`
-   `Refrigerator`
-   `Shelf`

### InStoreLocationType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Type of in-store location. Most retail stores have similar layouts and have common in-store location types. Possible values are: Assets Backroom Bin Other Shelf

Possible values are:

-   `Assets`
-   `Backroom`
-   `Bin`
-   `Other`
-   `Shelf`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the GPS coordinates of the retail store.

This is a relationship field.

**Relationship Name:** Location

**Relationship Type:** Lookup

**Refers To:** Location

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** User-defined name of the in-store location.

### PlanogramId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Planogram image associated with the in-store location.

This is a relationship field.

**Relationship Name:** Planogram

**Relationship Type:** Lookup

**Refers To:** Image

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the store associated with the location.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Master-Detail

**Refers To:** RetailStore

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date for the secondary placement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[InStoreLocationHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
