---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e1aa1cfa87681b456081007a6948ddeb17912f2743e50fe6ecfc9faa4214699
title: AssessmentTaskDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assessmenttaskdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttaskdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14d4a186c68915ee714357d5a7427e79500354a62aa72fd724ccf6548def3a3d
products:
  - Consumer Goods
---

# AssessmentTaskDefinition

Associate an assessment task with an assessment indicator definition. This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the assessment task definition.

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

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identification of the task.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the assessment Indicator definition record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### TaskType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Type of a task that the sales rep can perform during the visit.

Possible values are:

-   `InventoryCheck`
-   `PlanogramCheck`
-   `PromotionCheck`
-   `ConductInStoreSurveys`
-   `PlaceOrder`
-   `Other`
