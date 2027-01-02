---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38baa57864aa04f4a48dc9618ea89f623f238b8cf029dc07a5a0805dea88a6d8
title: OrderSummaryRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ordersummaryrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummaryrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3390ebe47e9b20dcfcf489ded290e5417bc2c4a65a62bc095cbb5816b536772e
products:
  - Salesforce Platform
---
# OrderSummaryRelationship

Junction object used to track how an original order summary (created before any exchanges have occurred) relates to other order summary objects in a chain of exchange orders.

An exchange order is an OrderSummary object whose `SourceProcess` property is set to Exchange. An original order summary can have an exchange order, which in turn can have yet another exchange order, and so on. The OrderSummaryRelationship object maintains this relationship between OrderSummary objects.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AssociatedOrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated OrderSummary.

This field is a relationship field.
- **Relationship name:** AssociatedOrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### AssociatedOrderSummaryStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Status of the associated OrderSummary.

The default value is `Created`.
- **Possible values:**
  - **Activated** — Activated
  - **Approved** — Approved
  - **Canceled** — Canceled
  - **Created** — Created (default)
  - **Fulfilled** — Fulfilled
  - **Returned** — Returned
  - **Waiting to Fulfill** — Waiting to Fulfill
- **Default value:** Created

### AssociatedRelationshipType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Relationship type of the associated OrderSummary.
- **Possible values:**
  - **Exchange** — Exchange

### MainAttachedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of an Order (Change Order) or a ReturnOrder that belongs to the parent OrderSummary (whose ID is stored in the `MainOrderSummaryId` field).

This field is a polymorphic relationship field.
- **Relationship name:** MainAttachedTo
- **Relationship type:** polymorphic
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### MainOrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated OrderSummary’s parent.

This field is a relationship field.
- **Relationship name:** MainOrderSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the OrderSummaryRelationship.

### RootOrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the original OrderSummary that existed before any exchange orders were created.

This field is a relationship field.
- **Relationship name:** RootOrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

