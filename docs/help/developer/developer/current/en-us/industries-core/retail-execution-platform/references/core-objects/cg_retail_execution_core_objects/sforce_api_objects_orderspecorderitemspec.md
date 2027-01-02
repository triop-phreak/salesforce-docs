---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8edc5c5f1b98bf735ce7f7fce7919f1447cf08061bb394176249f0076a7f2134
title: OrderSpecOrderItemSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_orderspecorderitemspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderspecorderitemspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3043003c3e3682ccfe3e4c3aa0e18ac42c285857984ee0b5c6e98d19d42ba04
products:
  - Consumer Goods
---
# OrderSpecOrderItemSpec

Each row represents the relationship between an Order Specification and its Order Product Specification. This link connects the configured order type to product rules, that governs product-level behaviors such as pricing and inventory impact.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsDefaultOrderItemSpec

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether an order product specification is the default order product specification for orders created using the order specification.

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

### OrderItemSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The order product specification related to the order specification.

This is a relationship field.

**Relationship Name:** OrderItemSpec

**Relationship Type:** Lookup

**Refers To:** OrderItemSpec

### OrderSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The order specification related to the order product specification.

This is a relationship field.

**Relationship Name:** OrderSpec

**Relationship Type:** Master-Detail

**Refers To:** OrderSpec

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The association between the order product specification and order template specification begins on this date.

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The association between the order product specification and order template specification ends on this date.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OrderSpecOrderItemSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
