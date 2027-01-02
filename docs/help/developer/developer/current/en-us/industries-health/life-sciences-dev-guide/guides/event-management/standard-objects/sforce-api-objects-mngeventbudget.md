---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9188907d22c39e2b6915d661112a9984a295133528ab3cfcb1d08fda2c4d44d9
title: MngEventBudget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-mngeventbudget.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventbudget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bda37d4b1e7d871da611eae276e3213bce057f8aac7f6c6211297673ea006b4
products:
  - Life Sciences
---

# MngEventBudget

Represents a junction between a managed event and the budget that's allocated for the managed event. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocatedAmount

- **Type**: currency
- **Properties**: Create, Filter, Sort, Update
- **Description**: Required. The amount that's allocated from the budget for the managed event.

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the budget associated with the managed event budget.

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

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### MngEventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the managed event associated with the managed event budget.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Relationship Type**: Master-detail
- **Refers To**: MngEvent (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the managed event budget.

### ReleasedUnutilizedAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The unutilized amount from the allocated managed event budget that remains unconsumed after the event closes, which is released back to the source parent budget. The system calculates it as the allocated amount minus the actual expenses upon closure.

  This field is a calculated field.

  Available in API version 69.0 and later.

### TotalActualExpenseAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total amount that's spent from the budget for the managed event.

### TotalEstimatedExpenseAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total amount estimated to be spent from the budget for the managed event.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MngEventBudgetChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [MngEventBudgetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [MngEventBudgetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
