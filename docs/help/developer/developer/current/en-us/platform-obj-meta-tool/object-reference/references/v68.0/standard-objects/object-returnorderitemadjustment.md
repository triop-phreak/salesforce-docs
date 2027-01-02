---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64d734d0e1febf38990dd0b0b44cbbecbb6bda20404283baa7c175fd5724bf72
title: ReturnOrderItemAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-returnorderitemadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84c12a370c24cf13bc36026fe34339317c18b318524a5f15d666c0b66e24ac6a
products:
  - Salesforce Platform
---
# ReturnOrderItemAdjustment

Represents a price adjustment on a return order line item.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Order Management must be enabled.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** Amount, not including tax, of the adjustment.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the adjustment.

### OrderItemAdjustLineSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the order item adjustment line summary associated with the adjustment.
- **Relationship name:** OrderItemAdjustLineSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemAdjustmentLineSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlinesummary.html)

### ReturnOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the return order associated with the return order line item to which the adjustment applies.

This is a relationship field.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### ReturnOrderItemAdjustmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the return order item adjustment.

### ReturnOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the return order line item to which this adjustment applies.

This is a relationship field.
- **Relationship name:** ReturnOrderLineItem
- **Relationship type:** masterdetail
- **Refers to:** [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html)

### TotalAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of the adjustment, inclusive of tax. This amount is equal to Amount + TotalTaxAmount.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the Amount.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ReturnOrderItemAdjustmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

