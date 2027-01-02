---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e054ea6774bce8370f00f7ef213f5083f1db33a360aa39a4e583c3320adcf7ee
title: EstimatedExpensePtcpAlloc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-estimatedexpenseptcpalloc.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-estimatedexpenseptcpalloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d2838fa901266e458ff5cc7429097c3da1bb2df7448834b9c0b051354adad83
products:
  - Life Sciences
---

# EstimatedExpensePtcpAlloc

Each row represents an allocation of managed event participant to an estimated expense of a managed event. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Sort, Update
- **Description**: The amount allocated to the participant for an estimated expense.

### EstimatedExpenseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The amount a participant estimates will be spent at the managed event.

  This field is a relationship field.

- **Relationship Name**: EstimatedExpense
- **Relationship Type**: Master-detail
- **Refers To**: EstimatedExpense (the master object)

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
- **Description**: The name of the Estimated Expense Participant Allocation.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the managed event participant who's incurring the expense.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Refers To**: MngEventParticipant

