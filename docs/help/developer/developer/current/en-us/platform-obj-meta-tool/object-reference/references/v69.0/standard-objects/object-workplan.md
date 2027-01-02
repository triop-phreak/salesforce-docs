---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9f00c74f8325c06c545ef8e5b89ade30415fef10247a45b135d5ed06ab3781a
title: WorkPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4948b607cf667ef1625b23ee0bfc45f475fda460eb3067aa32e5aa5afc29466d
products:
  - Salesforce Platform
---
# WorkPlan

Represents a work plan for a work order or work order line item.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the work plan.

### EstimatedDurationInMinutes

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### ExecutionOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order in which the work plan is executed. Only positive values or null are supported.

### IsWorkStepSequenceEnforced

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the work plan.

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 54.0
- **Description:** The ID of the work order, work order line item, or change request that the work plan is associated with.

This field is a polymorphic relationship field.
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [UserAssistanceCapability](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userassistancecapability.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### ParentRecordType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** Describes whether the parent record is a work order, work order line item, or change request.

### WorkOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The ID of the work order.
- **Relationship name:** WorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### WorkOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the work order line item.
- **Relationship name:** WorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### WorkPlanTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The ID of the work plan template record.

This field is a relationship field.
- **Relationship name:** WorkPlanTemplate
- **Relationship type:** relationship
- **Refers to:** [WorkPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkPlanChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [WorkPlanFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkPlanHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkPlanOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkPlanShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

