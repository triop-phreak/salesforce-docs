---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf4a8208cd3eb80a29d026b9501c6b65ccfa30e11532bf0a79d1c4bf61e6380a
title: OrderSummaryAdditionalInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ordersummaryadditionalinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummaryadditionalinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfca487ae5d3e43b61aa9cfeb44a1995b16813e663a5486dc3d903640b8092be
products:
  - Salesforce Platform
---
# OrderSummaryAdditionalInfo

Stores information related to OrderSummary including context around the order, such as inventory reservation details, order origination, and other values that Einstein uses to perform order analysis. Only reservation details can be stored in this object.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce license is enabled.

## Fields

### AdjustmentsVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** Represents the adjustment algorithm that was used to create adjustments for this order

### BasketExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Basket UUID of the external system or service, in 36-character format.

### ChannelType

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Sales channel type code. The code space is defined externally by B2C Commerce.

### InventoryReservationExtRef

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Holds an external reference identifier for tracking the inventory reservation.

### InventoryReservationIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Inventory reservation identifier for the order, if available. Since this value can come from external systems, the value type has no lookup or enforcement.

### InventoryReservationMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Holds any details or other relevant information that can further explain the status of the reservation.

### InventoryReservationState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the reservation, if available.
- **Possible values:**
  - **DEFERRED** — DEFERRED
  - **NOT_APPLICABLE** — NOT_APPLICABLE
  - **PERMANENT** — PERMANENT
  - **TEMPORARY** — TEMPORARY

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the OrderSummaryAdditionalInfo record.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Unique ID of the order associated with this record.

This field is a relationship field.
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique ID of the associated OrderSummary to which the specific OrderSummaryAdditionalInfo applies.

This field is a relationship field.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### ChannelOrderIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 69.0
- **Description:** Identifier of the order in the external sales channel.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderSummaryAdditionalInfoFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrderSummaryAdditionalInfoOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrderSummaryAdditionalInfoShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

