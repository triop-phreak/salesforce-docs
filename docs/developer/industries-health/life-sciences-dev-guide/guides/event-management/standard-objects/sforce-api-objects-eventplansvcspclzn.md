---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b1331a6ec57464a18c167534e0685f5bc1163eb87e6c795f848e65d8c0a8a81
title: EventPlanSvcSpclzn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-eventplansvcspclzn.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-eventplansvcspclzn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e45d59c69c607dac0cb2da0ccf7cff94e8215e7f6010d4fba13b08d175830a94
products:
  - Life Sciences
---

# EventPlanSvcSpclzn

Each row represents a junction between an event plan and a specific event service specialization, ensuring the plan's resources are appropriately constrained by the specialization's compliance and budgetary rules to maintain strategic alignment. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrentEventCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of events that the specialization or tier has currently been a part of.

### CurrentTotalSpendAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount that is spent on the specialization or tier across all events.

### EventMgmtSvcSpclznId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the service specialization that is associated with the event plan.

  This field is a relationship field.

- **Relationship Name**: EventMgmtSvcSpclzn
- **Refers To**: EventMgmtSvcSpclzn

### EventMgmtSvcSpclznTierId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the service specialization tier that is associated with the event plan.

  This field is a relationship field.

- **Relationship Name**: EventMgmtSvcSpclznTier
- **Refers To**: EventMgmtSvcSpclznTier

### EventPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the event plan that the related event service specialization is a part of.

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
- **Description**: The timestamp when the current user last viewed this record.

### MaxEventLimit

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The maximum number of events the specialization or tier can be a part of.

### MaxSpendAmountLimit

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The maximum amount that can be spent for the specialization or tier across all events.

### MaxSpendAmountLimitPerEvent

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The maximum amount that can be spent on the specialization or tier for an event.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the event plan service specialization.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EventPlanSvcSpclznFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [EventPlanSvcSpclznHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
