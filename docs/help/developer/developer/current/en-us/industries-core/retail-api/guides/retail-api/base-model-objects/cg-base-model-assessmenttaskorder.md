---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d3e82eb4ea1e4a8f58621fb47e7a3a5fb652f4a35ea7d9e7c6e08301cbeb179
title: AssessmentTaskOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assessmenttaskorder.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttaskorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22ba3174e972acdb9ed463490b925caa9af4d21fa9155dd4547a3a6f013b3e8e
products:
  - Consumer Goods
---

# AssessmentTaskOrder

Define an order activity that the sales rep can perform during a visit to the stores. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Fields

### AssessmentTaskId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the assessment task.

This is a relationship field.

**Relationship Name:** AssessmentTask

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTask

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

**Description:** Unique identifier for the assessment Indicator definition for the order creation task.

### OrderId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the order

This is a relationship field.

**Relationship Name:** Order

**Relationship Type:** Master-Detail

**Refers To:** Order

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the retail store.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore
