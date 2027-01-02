---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81a56a2eb32f71d945be5ab03535753c0b0fff169b0f6bf8a7e79a17ae24468b
title: OrderSummaryAdditionalInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-ordersummaryadditionalinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummaryadditionalinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79e566b70a56f4a854cc7268d13216280bde13621dd6dbfdc2ac1153122f83db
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

### ChannelType

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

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

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderSummaryAdditionalInfoFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrderSummaryAdditionalInfoOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrderSummaryAdditionalInfoShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

