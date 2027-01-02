---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e57b1a857ec9515637b7dd3f92dce2de76a7485fd6d28f9b1627dc31e0558d1e
title: PickTicketAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pickticketassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticketassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dfee9fdc3488fbb391430764713f82b6c5a4f915b4216ce2665b87e1cb4979f
products:
  - Salesforce Platform
---
# PickTicketAssignment

Represents the association of a FulfillmentOrder with a PickTicket. A PickTicket has one PickTicketAssignment for each FulfillmentOrder containing products to be picked as part of that PickTicket.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with an Order Management Growth license.

## Fields

### AttachedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the FulfillmentOrder to associate with a PickTicket.

This field is a relationship field.
- **Relationship name:** AttachedTo
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html)

### PickTicketAssignmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the PickTicketAssignment.

### PickTicketId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the PickTicket to associate with a FulfillmentOrder.

This field is a relationship field.
- **Relationship name:** PickTicket
- **Relationship type:** masterdetail
- **Refers to:** [PickTicket](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticket.html)

