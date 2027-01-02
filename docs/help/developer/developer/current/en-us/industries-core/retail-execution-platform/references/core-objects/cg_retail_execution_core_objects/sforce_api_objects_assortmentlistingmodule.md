---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00683c9a34f66dcb88d927be89cc036d8f3736191a60688cbc456bad325f72c8
title: AssortmentListingModule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assortmentlistingmodule.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentlistingmodule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04f20f69b09d1fe3a62c0bda8dd632009226b5a332d8fc2619f321e1d98eae37
products:
  - Consumer Goods
---
# AssortmentListingModule

Each row represents a junction between an Assortment and a Retail Listing Module to define which listing modules are relevant for a specific assortment. This junction controls the columns rendered in the product grid by filtering out irrelevant modules and displaying only the subset of modules associated with the assortment.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** References the parent Assortment record associated with the retail listing module.

This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Master-Detail

**Refers To:** Assortment

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Specifies the numeric position that determines the display order within the retail listing module.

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

### RetailListingModuleId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** References the Retail Listing Module that defines the display configuration.

This is a relationship field.

**Relationship Name:** RetailListingModule

**Relationship Type:** Lookup

**Refers To:** RetailListingModule

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssortmentListingModuleHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
