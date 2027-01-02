---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c318c07fdd76a59140693b055cde7666f637d67727661f1a2ed7e02079e9244f
title: FulfillmentOrderItemTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fulfillmentorderitemtax.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderitemtax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87dd0d2f4a6e26a3fe9d3c2a5230bb87be793afd6eb0a53f0bdb073333571987
products:
  - Salesforce Platform
---
# FulfillmentOrderItemTax

Represents the tax on a FulfillmentOrderLineItem or FulfillmentOrderItemAdjustment. Corresponds to an OrderItemTaxLineItemSummary.

This object is used for calculations and doesn’t have a default record page.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** Amount of tax represented by the FulfillmentOrderItemTax.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the FulfillmentOrderItemTax.

### FulfillmentOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated FulfillmentOrder.
- **Relationship name:** FulfillmentOrder
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html)

### FulfillmentOrderItemAdjustId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** If this object represents tax on an adjustment, this value is the ID of the FulfillmentOrderItemAdjustment to which the tax applies. If this value is null, the adjustment applies to a FulfillmentOrderLineItem.
- **Relationship name:** FulfillmentOrderItemAdjust
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrderItemAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderitemadjustment.html)

### FulfillmentOrderItemTaxNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the FulfillmentOrderItemTax.

### FulfillmentOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** If this object represents tax on a FulfillmentOrderLineItem, this value is the ID of that FulfillmentOrderLineItem. If this object represents tax on an adjustment, this value is the ID of the FulfillmentOrderLineItem to which the adjustment applies.
- **Relationship name:** FulfillmentOrderLineItem
- **Relationship type:** masterdetail
- **Refers to:** [FulfillmentOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderlineitem.html)

### OrderItemTaxLineItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the OrderItemTaxLineItemSummary associated with the OrderItemSummary that corresponds to the FulfillmentOrderLineItem to which the tax applies.
- **Relationship name:** OrderItemTaxLineItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemTaxLineItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitemsummary.html)

### Rate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Tax rate used to calculate the Amount.

### TaxEffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Date on which the Amount was calculated. Important due to tax rate changes over time.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the Amount is actual or estimated.
- **Possible values:**
  - **Actual** — Actual
  - **Estimated** — Estimated

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulFillmentOrderItemTaxChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

