---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf2719abda5dd918f8cf6c18c85a84fc99361907bfc0bb3a96f453dcf209f630
title: BudgetCategoryValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-budgetcategoryvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategoryvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb7fd0d76c5b2520f9148af61a2f44ed282aa7d1c3fe4a067cf355538f087de0
products:
  - Salesforce Platform
---
# BudgetCategoryValue

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0

### ActualQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### BudgetCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BudgetCategory
- **Relationship type:** masterdetail
- **Refers to:** [BudgetCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategory.html)

### BudgetDivisionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** BudgetDivision
- **Relationship type:** relationship
- **Refers to:** [BudgetPeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetperiod.html)

### Comments

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Budget Category Value.

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### VarianceAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 59.0

### VarianceQuantity

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 59.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BudgetCategoryValueHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BudgetCategoryValueFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

