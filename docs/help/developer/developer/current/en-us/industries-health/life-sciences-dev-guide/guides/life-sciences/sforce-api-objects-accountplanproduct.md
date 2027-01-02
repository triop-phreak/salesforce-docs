---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a39eb8441b72e15ea9c4add9e5faa4752d30c9d7c5e388277b925a96dca34ff
title: AccountPlanProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-accountplanproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-accountplanproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5dce4c54f714d4046c27e7f73afded1db7e56bd210969dd641d80f85fb1fb73
products:
  - Life Sciences
---

# AccountPlanProduct

Represents all the products associated with an account plan or its objectives. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The account plan associated with a product.

  This field is a relationship field.

- **Relationship Name**: AccountPlan
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlan (the master object)

### AccountPlanObjectiveId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account plan objective associated with a product.

  This field is a relationship field.

- **Relationship Name**: AccountPlanObjective
- **Refers To**: AccountPlanObjective

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the account plan product record.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The specific product associated with an account plan or objective.

  This field is a polymorphic relationship field.

- **Relationship Name**: Product
- **Refers To**: LifeSciMarketableProduct, Product2

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountPlanProductChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.
