---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d80cc7e58968216573167996b7770a1e919942c953bada4d5314afeee9d3c27d
title: FulfillmentOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fulfillmentorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e33992d1b6dd39cd0e7b08900e2a4ffc759fa2b9f887c2499fac35848f3c5172
products:
  - Salesforce Platform
---
# FulfillmentOrderLineItem

Represents a product or delivery charge belonging to a FulfillmentOrder. Corresponds to an OrderItemSummary.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the FulfillmentOrderLineItem.

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** End date of the FulfillmentOrderLineItem.

### FulfillmentOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the FulfillmentOrder associated with the FulfillmentOrderLineItem.

This field is a relationship field.
- **Relationship name:** FulfillmentOrder
- **Relationship type:** masterdetail
- **Refers to:** [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html)

### FulfillmentOrderLineItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the FulfillmentOrderLineItem.

### GrossUnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Unit price, including tax, of the FulfillmentOrderLineItem. This value is equal to TotalPrice + TotalTaxAmount.

### InvoiceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** Invoice
- **Relationship type:** relationship
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### IsReship

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** Indicates whether the FulfillmentOrderLineItem belongs to a reshipment. The default value is false.
- **Default value:** false

### MainFulfillmentOrderLineItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** ID of the original FulfillmentOrderLineItem.

This field is a relationship field.
- **Relationship name:** MainFulfillmentOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderlineitem.html)

### OrderItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the original OrderItem for the OrderItemSummary associated with the FulfillmentOrderLineItem.

This field is a relationship field.
- **Relationship name:** OrderItem
- **Relationship type:** relationship
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the OrderItemSummary associated with the FulfillmentOrderLineItem.

This field is a relationship field.
- **Relationship name:** OrderItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### OriginalQuantity

- **Type:** double
- **Properties:** Create, Filter, Sort
- **Description:** Original quantity of the FulfillmentOrderLineItem.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the product represented by the FulfillmentOrderLineItem.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** ProductItem
- **Relationship type:** relationship
- **Refers to:** [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html)

### ProductRequestLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** ProductRequestLineItem
- **Relationship type:** relationship
- **Refers to:** [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html)

### ProductTransferId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** ProductTransfer
- **Relationship type:** relationship
- **Refers to:** [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Current quantity of the FulfillmentOrderLineItem. Equal to the original quantity minus any canceled quantity.

### QuantityUnitOfMeasure

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Unit of measure of the quantity, for example: unit, gallon, ton, or case.

### RejectReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** If the FulfillmentOrderLineItem was rejected by a fulfillment location, the reason for the rejection.

Default values are:

This field is available in API version 56.0 and later.
- **Possible values:**
  - **Damaged** — Damaged
  - **Just Sold** — Just Sold
  - **Other** — Other
  - **Out of Packing Supplies** — Out of Packing Supplies
  - **Out of Stock** — Out of Stock

### RejectedQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Used by the Distributed Order Management package and Store Fulfillment app to store the quantity that has been rejected by a fulfillment location.

### ReshipReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** If the FulfillmentOrderLineItem belongs to a reshipment, the reason for the reshipment.

Default values are:

This field is available in API version 53.0 and later.
- **Possible values:**
  - **Damaged** — Damaged
  - **Lost** — Lost
  - **Unknown** — Unknown
  - **Wrong Item** — Wrong Item

### ServiceDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Service or start date of the FulfillmentOrderLineItem.

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total of any price adjustments applied to the FulfillmentOrderLineItem.

### TotalAdjustmentAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the price adjustments applied to the FulfillmentOrderLineItem, inclusive of tax. This amount is equal to TotalAdjustmentAmount + TotalAdjustmentTaxAmount.

### TotalAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalAdjustmentAmount.

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, including adjustments and tax, of the FulfillmentOrderLineItem.

### TotalLineAmount

- **Type:** currency
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort
- **Description:** Total, not including adjustments or tax, of the FulfillmentOrderLineItem.

### TotalLineAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total price of the FulfillmentOrderLineItem, inclusive of tax. This amount is equal to TotalLineAmount + TotalLineTaxAmount.

### TotalLineTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalLineAmount.

### TotalPrice

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, including adjustments but not tax, of the FulfillmentOrderLineItem. Equal to UnitPrice times Quantity.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalPrice.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Type of the FulfillmentOrderLineItem. Matches the type of the associated OrderItemSummary. Delivery Charge indicates that the FulfillmentOrderLineItem represents a delivery charge. Fee indicates that it represents another type of fee, such as a return fee. Order Product indicates that it represents any other type of product, service, or charge. Each type corresponds to one type code, shown here in parentheses.
- **Possible values:**
  - **Delivery Charge** — Delivery Charge
  - **Fee** — Fee
  - **Order Product** — Order Product

### TypeCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Type code of the FulfillmentOrderLineItem. Matches the type code of the associated OrderItemSummary. Processing depends on this value. Charge indicates that the FulfillmentOrderLineItem represents a charge or fee. Product indicates that it represents any other type of product, service, or charge. A type code can be associated with one or more types.
- **Possible values:**
  - **Charge** — Charge
  - **Product** — Product

### UnitPrice

- **Type:** currency
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort
- **Description:** Unit price of the FulfillmentOrderLineItem.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulFillmentOrderChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

