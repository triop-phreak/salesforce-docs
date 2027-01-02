---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff77fd7e6404e68d790b0b0e7df02837af580cdb34c89c1cfc3362d833bc99c
title: FinancialGoalFunding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-financialgoalfunding.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-financialgoalfunding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4bc211156507d0f64a613ac38026b4a1c58c1903a8dfae3a6fd476319fe1483
products:
  - Financial Services
---

# FinancialGoalFunding

The financial goal of an individual or person account that requires funding. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount contributed to the financial goal.

### FinancialGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The financial goal of an individual or person account that requires funding.

  This field is a relationship field.

- **Relationship Name**: FinancialGoal
- **Relationship Type**: Lookup
- **Refers To**: FinancialGoal

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FinancialGoalFundingChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.
