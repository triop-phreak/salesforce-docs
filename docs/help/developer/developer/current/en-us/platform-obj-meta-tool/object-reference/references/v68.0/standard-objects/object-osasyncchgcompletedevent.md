---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e189febf4c791b21d45c1310ca2182e33bfa4b3ac6f9b4e4a8f7acff5a43aa5d
title: OSAsyncChgCompletedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-osasyncchgcompletedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-osasyncchgcompletedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a69e9903249b67e85050c5f4c29f4762898f5f6192869b3b4fe306cb7df206b0
products:
  - Salesforce Platform
---
# OSAsyncChgCompletedEvent

An event that allows the processing of the credit memo, invoices, and other entities after a bulk action has successfully completed. The event provides all of the values that would exist on the synchronous APIs.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### ActionType

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The type of the action that gets applied to Order Summary
- **Possible values:**
  - **CANCEL_ALL**
  - **RETURN_ALL**

### AsyncOperationLogId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The ID of the AsyncOperationLog.

This field is a relationship field.
- **Relationship name:** AsyncOperationLog
- **Relationship type:** relationship
- **Refers to:** [AsyncOperationLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationlog.html)

### CurrencyIsoCode

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The ISO code for the currency of the OrderSummary that's associated with the FulfillmentOrder. This field is available only for orgs with multicurrencies enabled.
- **Possible values:**
  - **CNY** — Chinese Yuan
  - **GBP** — British Pound
  - **USD** — U.S. Dollar (default)
- **Default value:** USD

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Description:** Uniquely identifies an event message. The ID used to match the events that are returned in the callback result with the events in the publish call.

### FeeChangeOrderId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The change order for the fee ID. This order usually used for invoices.

This field is a relationship field.
- **Relationship name:** FeeChangeOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### GrandTotalAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The new order summary's grand total.

This amount is equal to TotalAmount + TotalTaxAmount.

### InFulfillmentChangeOrderId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The change order for any items during fulfillment.

This field is a relationship field.
- **Relationship name:** InFulfillmentChangeOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The foreign key for the master Order Summary entity.

This field is a relationship field.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### PostFulfillmentChangeOrderId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The change order for any items post-fulfillment. This ID is used for credit memos refunds

This field is a relationship field.
- **Relationship name:** PostFulfillmentChangeOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### PreFulfillmentChangeOrderId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The change order for any items that haven't been fulfilled.

This field is a relationship field.
- **Relationship name:** PreFulfillmentChangeOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### TotalAdjDistAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total distributed adjustment amount without taxes.

### TotalAdjDistTaxAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total distributed adjustment taxes.

### TotalAdjustedDeliveryAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total delivery adjusted amount without taxes.

### TotalAdjustedDeliveryTaxAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total delivery adjusted tax amount .

### TotalAdjustedProductAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total adjusted product amount without tax.

### TotalAdjustedProductTaxAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total adjusted product tax amount.

This amount is equal to TotalAdjustmentAmount + TotalAdjustmentTaxAmount.

### TotalAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total amount, not including taxes.

### TotalExcessFundsAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The amount used to determine if a refund is needed pre-fulfillment.

### TotalFeeAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** Total fee amount, not including taxes.

### TotalFeeTaxAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total fee tax amount.

### TotalRefundableAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The amount that can be refunded to the client.

### TotalRequiredFundsAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The total amount of required funds.

### TotalTaxAmount

- **Type:** double
- **Properties:** Create, Nillable
- **Description:** The combined total of all taxes.

