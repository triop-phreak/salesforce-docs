---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b88620464756500d7cd6c02a06badbbfdb86afb96b00808f326efb5d507a7332
title: PickTicket
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pickticket.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fc0a7d9145a3d80213a0f33e620016727f8473a450b18538c66ab4cd574e35c
products:
  - Salesforce Platform
---
# PickTicket

A PickTicket represents quantities of one or more products to be picked for fulfillment at a location. It can include products belonging to one or more fulfillment orders.

A PickTicket is associated with one or more PickTicketAssignments and one or more PickTicketProducts. Each PickTicketAssignment represents the relationship between the PickTicket and a FulfillmentOrder. Each PickTicketProduct represents the quantity of a product to be picked as part of the PickTicket. If multiple FulfillmentOrders associated with the PickTicket include the same product, one PickTicketProduct can represent the total quantity of that product to be picked for all of those FulfillmentOrders.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with an Order Management Growth license.

## Fields

### AssignedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user assigned to pick the items associated with the PickTicket.

This field is a relationship field.
- **Relationship name:** AssignedTo
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The location fulfilling the items to be picked.

This field is a relationship field.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### PickTicketNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the PickTicket.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Status of the PickTicket. Each status corresponds to one status category, shown here in parentheses. You can customize the status picklist to represent your business processes, but the status category picklist is fixed because processing is based on those values. If you customize the status picklist, include at least one status value for each status category.

Default values are:
- **Possible values:**
  - **Assigned** — Assigned
  - **Canceled** — Canceled
  - **Completed** — Completed
  - **Created** — Created
  - **Draft** — Draft
  - **Picked** — Picked
  - **Picking** — Picking

### StatusCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Status category of the PickTicket. Processing of the PickTicket depends on this value. Each status category corresponds to one or more status values.

The default value is `DRAFT`.
- **Possible values:**
  - **ACTIVE** — ACTIVE
  - **CANCELED** — CANCELED
  - **COMPLETED** — COMPLETED
  - **DRAFT** — DRAFT (default)
- **Default value:** DRAFT

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PickTicketFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PickTicketShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

