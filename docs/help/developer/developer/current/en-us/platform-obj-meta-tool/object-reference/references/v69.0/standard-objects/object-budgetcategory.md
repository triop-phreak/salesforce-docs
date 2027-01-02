---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40173735fff84754955706ffb34b4318ba7ab4d4de40f76ae459b8cd48d5d29
title: BudgetCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-budgetcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a86ffa00f8ca2daf47150a6d62049bb75a829615f6ac18f0ec59873ae34eaf2c
products:
  - Salesforce Platform
---

# BudgetCategory

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BudgetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Budget
- **Relationship type:** masterdetail
- **Refers to:** [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Budget Category.

### Reason

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SequenceNumber

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BudgetCategoryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BudgetCategoryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

