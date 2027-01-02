---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7614a9f46a150b71b617f4aea60041f0197d6e360f3cb65f0dcf9b2cf4b38cd
title: OrderItemSummaryChngEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderitemsummarychngevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummarychngevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6b7c6d9d42c76f9c43ae7ee5af92acec45f615fde8ab0d3287240206956aa34
products:
  - Salesforce Platform
---
# OrderItemSummaryChngEvent

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`

## Fields

### ChannelType

- **Type:** int
- **Properties:** Nillable

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### ExternalReferenceIdentifier

- **Type:** string
- **Properties:** Nillable

### NewAdjustedLineAmount

- **Type:** double
- **Properties:** Nillable

### NewAdjustedLineAmtWithTax

- **Type:** double
- **Properties:** Nillable

### NewQuantity

- **Type:** double
- **Properties:** Nillable

### NewQuantityAllocated

- **Type:** double
- **Properties:** Nillable

### NewQuantityCanceled

- **Type:** double
- **Properties:** Nillable

### NewQuantityDecomposed

- **Type:** double
- **Properties:** Nillable

### NewQuantityFulfilled

- **Type:** double
- **Properties:** Nillable

### NewQuantityReshipped

- **Type:** double
- **Properties:** Nillable

### NewQuantityReturnInitiated

- **Type:** double
- **Properties:** Nillable

### NewQuantityReturned

- **Type:** double
- **Properties:** Nillable

### NewQuantityShipped

- **Type:** double
- **Properties:** Nillable

### NewStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist

### NewTotalAdjustedLineTaxAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalAdjustmentAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable

### NewTotalAdjustmentDistAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalAdjustmentDistAmtWithTax

- **Type:** double
- **Properties:** Nillable

### NewTotalAdjustmentDistTaxAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalAmtWithTax

- **Type:** double
- **Properties:** Nillable

### NewTotalLineAdjustmentAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalLineAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable

### NewTotalLineAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalLineAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalLineTaxAmount

- **Type:** double
- **Properties:** Nillable

### NewTotalPrice

- **Type:** double
- **Properties:** Nillable

### OldAdjustedLineAmount

- **Type:** double
- **Properties:** Nillable

### OldAdjustedLineAmtWithTax

- **Type:** double
- **Properties:** Nillable

### OldQuantity

- **Type:** double
- **Properties:** Nillable

### OldQuantityAllocated

- **Type:** double
- **Properties:** Nillable

### OldQuantityCanceled

- **Type:** double
- **Properties:** Nillable

### OldQuantityDecomposed

- **Type:** double
- **Properties:** Nillable

### OldQuantityFulfilled

- **Type:** double
- **Properties:** Nillable

### OldQuantityReshipped

- **Type:** double
- **Properties:** Nillable

### OldQuantityReturnInitiated

- **Type:** double
- **Properties:** Nillable

### OldQuantityReturned

- **Type:** double
- **Properties:** Nillable

### OldQuantityShipped

- **Type:** double
- **Properties:** Nillable

### OldStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist

### OldTotalAdjustedLineTaxAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalAdjustmentAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable

### OldTotalAdjustmentDistAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalAdjustmentDistAmtWithTax

- **Type:** double
- **Properties:** Nillable

### OldTotalAdjustmentDistTaxAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalAmtWithTax

- **Type:** double
- **Properties:** Nillable

### OldTotalLineAdjustmentAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalLineAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable

### OldTotalLineAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalLineAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalLineTaxAmount

- **Type:** double
- **Properties:** Nillable

### OldTotalPrice

- **Type:** double
- **Properties:** Nillable

### OrderItemId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** OrderItem
- **Relationship type:** relationship
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** OrderItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### ReplayId

- **Type:** id
- **Properties:** Nillable

