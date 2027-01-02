---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d06953ac93a8c593ae9e8057735df1f46ef02c56f9b817bab7b61c20463ee7c9
title: BudgetCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-budgetcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-budgetcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b26ef9c888961c0b70275065504004c2e99f869cb16b18c7b98c81736e37c6a0
products:
  - Public Sector
---



# BudgetCategory

Represents the purpose of the budget line item. This object is available in API version 57.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Budgets system permission is assigned to users.

## Fields

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent budget that's associated with the budget category.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Relationship Type**: Master-Detail
- **Refers To**: Budget

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the budget category.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the budget category.

### Reason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason why an item is being included in the budget.

### SequenceNumber

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The number assigned to a budget category that's used to edit or show a category.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BudgetCategoryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [BudgetCategoryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
