---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1732e3a206f73f546bdef15929ab1245060c5d66ea0783cd8c4b41e636dbf2d
title: LocationAssortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_locationassortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_locationassortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f335a7a11ae0469383457162bff6d1e5a4f8407ed14c47be829002320fe5cd0
products:
  - Consumer Goods
---
# LocationAssortment

Each row links a specific assortment such as a mix of products or SKUs to a warehouse location. It enables a store manager to accurately track and manage the assortments available in a warehouse for storage and distribution.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Lookup

**Refers To:** Assortment

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether an assortment is available in a warehouse (true) or not (false).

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

**Properties:** Create, Filter, Group, Sort

**Description:** This is a relationship field.

**Relationship Name:** Location

**Relationship Type:** Master-Detail

**Refers To:** Location

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[LocationAssortmentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
