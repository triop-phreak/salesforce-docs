---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7516024b7de7e648458f73ffdc79e0d75b1f85deb0f0fe74ecce15e71b76ecf7
title: ReturnOrderItemTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-returnorderitemtax.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemtax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6eb0faa960990cadac9cfaa313b81e81302a2e52f17a054e69c813f3518623e
products:
  - Salesforce Platform
---
# ReturnOrderItemTax

Represents the tax on a return order line item or return order item adjustment.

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
- **Description:** Amount of tax represented by the return order item tax.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the return order item tax.

### OrderItemTaxLineItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the order item tax line item summary associated with the order item summary that corresponds to the return order line item to which the tax applies.
- **Relationship name:** OrderItemTaxLineItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemTaxLineItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitemsummary.html)

### Rate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax rate used to calculate the Amount.

### ReturnOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated return order.

This is a relationship field.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### ReturnOrderItemAdjustmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** If this object represents a tax on an adjustment, this value is the ID of the return order item adjustment to which the tax applies. If this value is null, the adjustment applies to a return order line item.

This is a relationship field.
- **Relationship name:** ReturnOrderItemAdjustment
- **Relationship type:** relationship
- **Refers to:** [ReturnOrderItemAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemadjustment.html)

### ReturnOrderItemTaxNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the return order item tax.

### ReturnOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** If this object represents a tax on a return order line item, this value is the ID of that return order line item. If this object represents a tax on an adjustment, this value is the ID of the return order line item to which the adjustment applies.

This is a relationship field.
- **Relationship name:** ReturnOrderLineItem
- **Relationship type:** masterdetail
- **Refers to:** [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html)

### TaxEffectiveDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Date on which the Amount was calculated. Important due to tax rate changes over time.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Shows whether the amount on the tax line is an estimate or the final calculated amount. Doesn’t set a value by default. Users can define automation to set and change the value as needed.
- **Possible values:**
  - **Actual** — Actual
  - **Estimated** — Estimated

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ReturnOrderItemTaxChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

