---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ef75e26a03b7691292f46bbf14ebc677ede33ba8af7d7c4919d9da2b9dfca9c
title: InStoreLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-instorelocation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-instorelocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a3ddb8c42d0b99a84e93eac5472804167485182c080ac9829cca7b96616b013
products:
  - Consumer Goods
---

# InStoreLocation

Create locations within a retail store’s layout such as aisles, shelves, or backrooms. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Category of similar in-store location types across a store group.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the in-store location.

### InStoreLocationType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Type of in-store location. Most retail stores have similar layouts and have common in-store location types.

Possible values are:

-   `Shelf`
-   `Bin`
-   `Backroom`
-   `Assets`
-   `Other`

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
