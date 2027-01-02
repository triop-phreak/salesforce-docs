---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e3066b4e84294687f86e712382d652279e19cadf65e8acc717d0cd73a1fc181
title: LocationUserAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_locationuserassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_locationuserassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6ca97c1d5fd3c233b9615ef73993625659afca43afb373e4d374a585ee90b7c
products:
  - Consumer Goods
---
# LocationUserAssignment

Each row associates an individual to a warehouse. An individual can be a driver, supervisor, or a sales representative. This object manages user access and roles within a warehouse.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the driver is at the specified location (true) or not (false).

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

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[LocationUserAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
