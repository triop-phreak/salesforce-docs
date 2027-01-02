---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62f01597444e18aa09f93b2cea4841395362fcd516be89773e13780b1dec1a66
title: OrderChangeLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderchangelog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderchangelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abb76fd1b095115311c263a53e86a17544bef12254fce5183d9054eaf87f3759
products:
  - Salesforce Platform
---
# OrderChangeLog

Represents a log record of all change requests made to an order post activation. A log record is always one-to-one to change an order request.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Commerce Cloud standard objects in the inventory data model require at least one of the following licenses: B2B Commerce, D2C Commerce.

## Fields

### ChangeLineId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the main change line created as a result of the change request. For example, if you change an order item, the `ChangeLineId` would be the change OrderItem ID, or if you change a shipping address, the `ChangeLineId` would be the change OrderDeliveryGroup ID.

This field is a polymorphic relationship field.
- **Relationship name:** ChangeLine
- **Relationship type:** polymorphic
- **Refers to:** [OrderAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroup.html), [OrderDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroup.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html), [OrderItemTaxLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitem.html)

### ChangeLineType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The method used to implement the change.
- **Possible values:**
  - **Delta** — Delta
  - **New** — New

### ChangeOrderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the change order.

This field is a relationship field.
- **Relationship name:** ChangeOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### ChangeRequest

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The unique ID of the request of which this change is a part.

### ChangeSummary

- **Type:** textarea
- **Description:** A human-readable summary of the change details.

Here’s an example of a change summary:

```
Reduced quantity by -3.
Change adjustment by $15.
Added an adjustment of $20.
Changed tax by $-0.11, effective 1/1/2020.
Added a tax of $1.5, effective 1/1/2020.
```

### ChangeType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of the change request.
- **Possible values:**
  - **NewAdjustmentGroups** — NewAdjustmentGroups — Add a new header level adjustment.
  - **NewLineAdjustments** — NewLineAdjustments — Add a new line level adjustment.
  - **NewOrderItems** — NewOrderItems — Add a new order item.
  - **QuantityChange** — QuantityChange — Add or remove quantity from an original order item.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name for the order change log.

### RelatedLineId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the main line that is changed as a result of this change.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedLine
- **Relationship type:** polymorphic
- **Refers to:** [OrderAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroup.html), [OrderDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroup.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html), [OrderItemTaxLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitem.html)

### RelatedOrderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the order that is changed.

This field is a relationship field.
- **Relationship name:** RelatedOrder
- **Relationship type:** masterdetail
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The order status of the change order.
- **Possible values:**
  - **Activated** — Activated
  - **Draft** — Draft

## Usage

Order change log entries are automatically created each time an order is modified.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderChangeLogFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrderChangeLogHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

