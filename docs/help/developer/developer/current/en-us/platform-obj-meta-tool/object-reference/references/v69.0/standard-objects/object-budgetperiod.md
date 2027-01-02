---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efb1b8ff66f11ce6a8c92dafffefd01cabbb3ad97be3e688e1d4cebc5e116468
title: BudgetPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-budgetperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16b43d804b68f374b5397ffec085dbd98c1c99d89dcf1ca52d06ccbc8fb9cc9e
products:
  - Salesforce Platform
---

# BudgetPeriod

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

### IsSubmitted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Budget Period.

### PeriodEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PeriodStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SequenceNumber

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BudgetPeriodHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BudgetPeriodFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

