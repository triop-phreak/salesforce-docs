---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d1196b672b9271332394e995970dcb95a846c6a93bb1d188af6bfdb17b9e9e0
title: BudgetProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-budgetproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-budgetproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ef6129ff2255bcec14407fe5062c2ddfad63ce3c02a0c303bc2aa2245c9b6a0
products:
  - Life Sciences
---

# BudgetProduct

Represents a junction between a budget and the product that the budget is assigned to. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the budget that's associated with the budget product.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Relationship Type**: Master-detail
- **Refers To**: Budget (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the budget product.

### ProductReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the product associated with the budget product.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductReferenceRecord
- **Refers To**: LifeSciMarketableProduct, Product2, ProductCategory

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BudgetProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [BudgetProductHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
