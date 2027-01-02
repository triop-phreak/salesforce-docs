---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56f258196fddeedd4fbc81b9884ab0dba625afdcafd1b19101aa59a5b3c18e2d
title: PromotionPresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_promotionpresentation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotionpresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fab960f24e53a45effdbd840c71ff198a75dc7ee17f8e30a082474dba810474
products:
  - Consumer Goods
---
# PromotionPresentation

Each row links a promotion with sales content. The content, which is related to a promotion, enables Sales representatives to deliver a consistent and effective pitch to Store Managers.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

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

### PresentationId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** Presentation

**Relationship Type:** Lookup

**Refers To:** Presentation

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-Detail

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PromotionPresentationHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
