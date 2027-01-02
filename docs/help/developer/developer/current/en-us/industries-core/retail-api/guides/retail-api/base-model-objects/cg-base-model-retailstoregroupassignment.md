---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06a8e9a9a12efcf118a496cb58c8bab4c47e4e9cd44fb0f8e4258813ca04c9b7
title: RetailStoreGroupAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-retailstoregroupassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailstoregroupassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 414f9c4e2070e1a1ae6f0a3ceb178c82169884ce1213d071f4c78b50e79229ab
products:
  - Consumer Goods
---

# RetailStoreGroupAssignment

Represents a junction between a retail store and a retail store group. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the store.

### PriorityOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order in which a store and store group assignment takes precedence over another assignment of the same store to another store group.

### RetailLocationGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The retail store group associated with the record.

This is a relationship field.

**Relationship Name:** RetailLocationGroup

**Relationship Type:** Master-Detail

**Refers To:** RetailLocationGroup

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The retail store associated with the record.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Master-Detail

**Refers To:** RetailStore
