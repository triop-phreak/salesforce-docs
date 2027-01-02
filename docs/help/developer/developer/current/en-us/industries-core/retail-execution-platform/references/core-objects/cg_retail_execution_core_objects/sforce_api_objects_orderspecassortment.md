---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a4142259e46b5c80beb9c1ed728f88521ceef9b736f297168436282fbf1bafa
title: OrderSpecAssortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_orderspecassortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderspecassortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00beddac34254813712b533e4ced6f4eea76f0924c8843e65ec36532b75afc0b
products:
  - Consumer Goods
---
# OrderSpecAssortment

Each row represents the relationship between a sales document assortment and an order template. This association enables the consistent and efficient ordering of specific product sets (for example, advertising materials) for recurring campaigns.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The assortment related to the order specification.

This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Lookup

**Refers To:** Assortment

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

**Description:** The name of the record.

### OrderSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The order specification related to the assortment.

This is a relationship field.

**Relationship Name:** OrderSpec

**Relationship Type:** Master-Detail

**Refers To:** OrderSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OrderSpecAssortmentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
