---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8760bb74a1cef412ea7ad7a83ded8efc075fc915fc59250bc54e2cd3135f2c
title: EstmtExpenseFundingSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-estmtexpensefundingsource.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-estmtexpensefundingsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd0f2c97e0bce2d857b795e78f2b2419062ccad179ca6b38eacac0fa222fd3c9
products:
  - Life Sciences
---

# EstmtExpenseFundingSource

Each row represents an allocation linking an estimated expense to a funding source, with the planned amount assigned to that source. It breaks down how a single expense is split across multiple budgets, or how one budget funds multiple expenses. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### MngEventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents a system-populated reference to the Managed Event record. The field is populated only when the parent Estimated Expense record is sourced from a managed event.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Refers To**: `ManagedEvent`
