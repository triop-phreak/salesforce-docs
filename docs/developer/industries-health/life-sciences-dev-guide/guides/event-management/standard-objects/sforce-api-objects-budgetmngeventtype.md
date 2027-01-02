---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 386f7233098bdbff977bf914a336403cbab6b74c82e99ab22a790499bd43c7b0
title: BudgetMngEventType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-budgetmngeventtype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-budgetmngeventtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b32f57e4fc619c021cd7b91ee768c57e7eacb74afc73008bcf7e536fa3667c37
products:
  - Life Sciences
---

# BudgetMngEventType

Each row represents a junction that links a budget to permitted event types, ensuring funds are only allocated to events that align with the budget's purpose. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the budget associated with the managed event type.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Refers To**: Budget

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### MngEventTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The type of event for which budget applicability or allocation is defined.

  This field is a relationship field.

- **Relationship Name**: MngEventType
- **Refers To**: MngEventType

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Budget Managed Event Type.

