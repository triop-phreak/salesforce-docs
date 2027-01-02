---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c75b71ac5ad66fb714a66249a4bd4d414bd7bceecb8f484c11728e615ea05ad
title: EventPlanBudget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-eventplanbudget.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-eventplanbudget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc8f4bf993ea1fc1b6d1810562193363e91dc77bb72e089fc5429c793ac9c12c
products:
  - Life Sciences
---

# EventPlanBudget

Represents a junction between an event plan and a budget that's allocated for the event plan. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The budget that the event plan's expenses are allocated to.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Refers To**: Budget

### EventPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The event plan that the related budget is a part of.

  This field is a relationship field.

- **Relationship Name**: EventPlan
- **Relationship Type**: Master-detail
- **Refers To**: EventPlan (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the event plan budget.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EventPlanBudgetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [EventPlanBudgetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
