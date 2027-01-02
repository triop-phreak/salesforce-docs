---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc09bc36b6beaee20bedd02d907169006f642434cec0efb8163af87e117dd584
title: StoreAssortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_storeassortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_storeassortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bdd564293ca82827868e82d6dd2376f0e1d94993083a21f0735dd84914cc0ab
products:
  - Consumer Goods
---
# StoreAssortment

Associate an assortment to either a store, a store group, or an account.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the account which the retail store is part of.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AssignmentType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Identifies if the association was created through direct user action or an automated process.

Possible values are:

-   `AutomatedAssignment`
-   `DirectAssignment`

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the assortment with which the store is associated.

This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Master-Detail

**Refers To:** Assortment

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when the assortment stops being applicable to the store.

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

**Description:** Unique identifier of the association.

### RetailLocationGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the store group.

This is a relationship field.

**Relationship Name:** RetailLocationGroup

**Relationship Type:** Lookup

**Refers To:** RetailLocationGroup

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the store with which the assortment is associated.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Start date of applicability of the assortment to a store, store group, or an account.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[StoreAssortmentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
