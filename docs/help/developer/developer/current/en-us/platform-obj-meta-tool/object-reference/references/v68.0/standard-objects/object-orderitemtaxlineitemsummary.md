---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 542045ed46da506cf66bb478602aafb65d4cf109c7a9bd31fca4e3722c5dfbe4
title: OrderItemTaxLineItemSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderitemtaxlineitemsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitemsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07143498ab0a4de83b15e93f3210fca81fc9a06d2b6969e52fad736a9dce305a
products:
  - Salesforce Platform
---
# OrderItemTaxLineItemSummary

Represents the current tax on an OrderItemSummary or OrderItemAdjustmentLineSummary. Corresponds to one or more order item tax line items, consisting of an original object and any change objects applicable to it.

## Version

Introduced in API version 48.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce license is enabled.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Amount of tax represented by the OrderItemTaxLineItemSummary.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### CalculationReferenceNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Reference number provided by the tax provider, such as Stripe, in the tax calculation API response.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the OrderItemTaxLineItemSummary.

This field can be edited.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the OrderItemTaxLineItemSummary.

### OrderItemAdjustmentLineSummaryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If this object represents tax on an adjustment, this value is the ID of the OrderItemAdjustmentLineSummary to which the tax applies. If this value is null, the adjustment applies to an OrderItemSummary.
- **Relationship name:** OrderItemAdjustmentLineSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemAdjustmentLineSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlinesummary.html)

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** If this object represents tax on an OrderItemSummary, this value is the ID of that OrderItemSummary. If this object represents tax on an adjustment, this value is the ID of the OrderItemSummary to which the adjustment applies.
- **Relationship name:** OrderItemSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the OrderSummary that the associated OrderItemSummary or OrderItemAdjustmentLineSummary belongs to.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### OriginalOrderItemTaxLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the original order item tax line item associated with this summary object. Nillable=true only if the associated order summary is unmanaged. For managed order summaries, nillable=false.
- **Relationship name:** OriginalOrderItemTaxLineItem
- **Relationship type:** relationship
- **Refers to:** [OrderItemTaxLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitem.html)

### Rate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Tax rate used to calculate the Amount.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### ReferenceNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### TaxEffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Date on which the Amount was calculated. Important due to tax rate changes over time.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### TransactionReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the Amount is actual or estimated.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.
- **Possible values:**
  - **Actual** — Actual
  - **Estimated** — Estimated

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderItemTaxLineItemSummaryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

