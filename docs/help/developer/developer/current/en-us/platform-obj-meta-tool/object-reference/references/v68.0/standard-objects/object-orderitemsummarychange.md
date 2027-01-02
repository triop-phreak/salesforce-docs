---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff20c6f37ac78adadb0fb20853cf2a51e8ba5dfdbc66b7c87ecb0e3b31758f90
title: OrderItemSummaryChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderitemsummarychange.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummarychange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc488c43e93b88452f706b5f63a9c4d16cb9b5de26381560b8b5004e531948f
products:
  - Salesforce Platform
---
# OrderItemSummaryChange

Represents a change to an OrderItemSummary, usually a reduction in quantity due to a cancel or return. Corresponds to a change order item.

This object is used for calculations and doesn’t have a default record page.

## Version

Introduced in API version 48.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### ChangeOrderItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the associated change order item.
- **Relationship name:** ChangeOrderItem
- **Relationship type:** relationship
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### ChangeType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Type of change represented by the OrderItemSummaryChange.
- **Possible values:**
  - **Add** — Add
  - **AddTax** — AddTax
  - **Cancel** — Cancel
  - **CancelFee** — CancelFee
  - **DeliveryChargeAdjustment** — DeliveryChargeAdjustment
  - **FeeAdjustment** — FeeAdjustment
  - **Modify** — Modify
  - **OrderAdjustmentGroup** — OrderAdjustmentGroup
  - **OrderDeliveryGroup** — OrderDeliveryGroup
  - **ProductAdjustment** — ProductAdjustment
  - **Return** — Return
  - **ReturnFee** — ReturnFee

### IsPreFulfillment

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the change occurs before the OrderItemSummary has been fulfilled.
- **Default value:** false

### OrderItemSummaryChangeNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the OrderItemSummaryChange.

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the OrderItemSummary to which the change applies.
- **Relationship name:** OrderItemSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the OrderSummary to which the associated OrderItemSummary belongs.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### Reason

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Reason for the change. You can customize this list.

The list has one default value:
- **Possible values:**
  - **Unknown** — Unknown

### ReasonText

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** Details about the reason for change.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderItemSummaryChangeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

