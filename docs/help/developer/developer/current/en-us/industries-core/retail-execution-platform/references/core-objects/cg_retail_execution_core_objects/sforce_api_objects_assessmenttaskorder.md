---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf27c9d28420e11efc6a49eb0ed97f8ad6be730277735059fd82a40873983a48
title: AssessmentTaskOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmenttaskorder.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aebbd990f64b3c10d0e4a978c81eddec2512d405521cebd572f9b6c3e19aafd6
products:
  - Consumer Goods
---
# AssessmentTaskOrder

Define an order activity that the sales rep can perform during a visit to the stores.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentTaskOrderHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
