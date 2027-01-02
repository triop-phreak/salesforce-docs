---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6527a1fc4fe3902b1a3374ec2d64e0e6daf58f71e664b3c4a0a2adff851b7e0
title: Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-budget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80845020f1017d40b699e934a99a12cdbe40818000412f4bf74763ab1f331694
products:
  - Salesforce Platform
---

# Budget

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### BudgetSpecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** BudgetSpec
- **Relationship type:** relationship
- **Refers to:** BudgetSpec

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### EstimatedUtilizationAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### InternalOrganizationUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** InternalOrganizationUnit
- **Relationship type:** relationship
- **Refers to:** [InternalOrganizationUnit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-internalorganizationunit.html)

### IsSubmitted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 58.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Budget.

### ParentBudgetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Relationship name:** ParentBudget
- **Relationship type:** relationship
- **Refers to:** [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html)

### PeriodEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PeriodName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PeriodStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Relationship name:** Program
- **Relationship type:** relationship
- **Refers to:** Program

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### RebateProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** RebateProgram
- **Relationship type:** relationship
- **Refers to:** RebateProgram

### SourceSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### UtilizedAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BudgetHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BudgetFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

