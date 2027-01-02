---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e41b40dd9c3ac84a85afeac8b7f909c0414cf965e17a1e872a09c245fefe197d
title: OrderItemSummaryChngEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderitemsummarychngevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummarychngevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a24d4fe799e12e078edf719bc945046752b8de54ca2c0b8829d134f0c5f413ad
products:
  - Salesforce Platform
---
# OrderItemSummaryChngEvent

Represents a change event fired when an OrderItemSummary record is modified, capturing both the previous and updated values for fields such as quantities, statuses, pricing amounts, adjustments, and taxes associated with an order item summary.

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`

## Fields

### ChannelType

- **Type:** int
- **Properties:** Nillable
- **Description:** Numeric code that identifies the sales channel associated with this order item summary.

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0
- **Description:** Universally unique identifier assigned to this change event, used to distinguish it from all other events.

### ExternalReferenceIdentifier

- **Type:** string
- **Properties:** Nillable
- **Description:** External reference identifier associated with the order item summary change event, used to correlate the event with records in external systems.

### NewAdjustedLineAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary AdjustedLineAmount field after the change that triggered this event.

### NewAdjustedLineAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary AdjustedLineAmtWithTax field after the change that triggered this event.

### NewQuantity

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary Quantity field after the change that triggered this event.

### NewQuantityAllocated

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityAllocated field after the change that triggered this event.

### NewQuantityCanceled

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityCanceled field after the change that triggered this event.

### NewQuantityDecomposed

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityDecomposed field after the change that triggered this event.

### NewQuantityFulfilled

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityFulfilled field after the change that triggered this event.

### NewQuantityReshipped

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityReshipped field after the change that triggered this event.

### NewQuantityReturnInitiated

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityReturnInitiated field after the change that triggered this event.

### NewQuantityReturned

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityReturned field after the change that triggered this event.

### NewQuantityShipped

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityShipped field after the change that triggered this event.

### NewStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist
- **Description:** Status of the OrderItemSummary after the change that triggered this event, categorizing the fulfillment or processing state of the order line.

### NewTotalAdjustedLineTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustedLineTaxAmount field after the change that triggered this event.

### NewTotalAdjustmentAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentAmount field after the change that triggered this event.

### NewTotalAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentAmtWithTax field after the change that triggered this event.

### NewTotalAdjustmentDistAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentDistAmount field after the change that triggered this event.

### NewTotalAdjustmentDistAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentDistAmtWithTax field after the change that triggered this event.

### NewTotalAdjustmentDistTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentDistTaxAmount field after the change that triggered this event.

### NewTotalAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentTaxAmount field after the change that triggered this event.

### NewTotalAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAmtWithTax field after the change that triggered this event.

### NewTotalLineAdjustmentAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAdjustmentAmount field after the change that triggered this event.

### NewTotalLineAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAdjustmentAmtWithTax field after the change that triggered this event.

### NewTotalLineAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAdjustmentTaxAmount field after the change that triggered this event.

### NewTotalLineAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAmount field after the change that triggered this event.

### NewTotalLineTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineTaxAmount field after the change that triggered this event.

### NewTotalPrice

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalPrice field after the change that triggered this event.

### OldAdjustedLineAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary AdjustedLineAmount field before the change that triggered this event.

### OldAdjustedLineAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary AdjustedLineAmtWithTax field before the change that triggered this event.

### OldQuantity

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary Quantity field before the change that triggered this event.

### OldQuantityAllocated

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityAllocated field before the change that triggered this event.

### OldQuantityCanceled

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityCanceled field before the change that triggered this event.

### OldQuantityDecomposed

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityDecomposed field before the change that triggered this event.

### OldQuantityFulfilled

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityFulfilled field before the change that triggered this event.

### OldQuantityReshipped

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityReshipped field before the change that triggered this event.

### OldQuantityReturnInitiated

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityReturnInitiated field before the change that triggered this event.

### OldQuantityReturned

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityReturned field before the change that triggered this event.

### OldQuantityShipped

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary QuantityShipped field before the change that triggered this event.

### OldStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist
- **Description:** Status of the OrderItemSummary before the change that triggered this event, capturing the prior fulfillment or processing state of the order line.

### OldTotalAdjustedLineTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustedLineTaxAmount field before the change that triggered this event.

### OldTotalAdjustmentAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentAmount field before the change that triggered this event.

### OldTotalAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentAmtWithTax field before the change that triggered this event.

### OldTotalAdjustmentDistAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentDistAmount field before the change that triggered this event.

### OldTotalAdjustmentDistAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentDistAmtWithTax field before the change that triggered this event.

### OldTotalAdjustmentDistTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentDistTaxAmount field before the change that triggered this event.

### OldTotalAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAdjustmentTaxAmount field before the change that triggered this event.

### OldTotalAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalAmtWithTax field before the change that triggered this event.

### OldTotalLineAdjustmentAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAdjustmentAmount field before the change that triggered this event.

### OldTotalLineAdjustmentAmtWithTax

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAdjustmentAmtWithTax field before the change that triggered this event.

### OldTotalLineAdjustmentTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAdjustmentTaxAmount field before the change that triggered this event.

### OldTotalLineAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineAmount field before the change that triggered this event.

### OldTotalLineTaxAmount

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalLineTaxAmount field before the change that triggered this event.

### OldTotalPrice

- **Type:** double
- **Properties:** Nillable
- **Description:** Value of the OrderItemSummary TotalPrice field before the change that triggered this event.

### OrderItemId

- **Type:** reference
- **Properties:** Nillable
- **Description:** Reference to the OrderItem record associated with the changed OrderItemSummary. This is a relationship field.
- **Relationship name:** OrderItem
- **Relationship type:** relationship
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Nillable
- **Description:** Reference to the OrderItemSummary record that was changed, triggering this event. This is a relationship field.
- **Relationship name:** OrderItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### ReplayId

- **Type:** id
- **Properties:** Nillable
- **Description:** An ID that refers to the position of the event in the event stream. Replay ID values aren't guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### NewQuantityDelivered

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 69.0
- **Description:** Value of the OrderItemSummary QuantityDelivered field after the change that triggered this event.

### OldQuantityDelivered

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 69.0
- **Description:** Value of the OrderItemSummary QuantityDelivered field before the change that triggered this event.

