---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d27da3af0fd55d4d7ad987a467323a51cbd846d851d1c5500f9f7465ff437df6
title: OrderSummary Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-ordersummary-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bb03af18fb304a810a6f89b5b43bbda01f9898995537929d246472a1f952cef
products:
  - Salesforce Platform
---

# OrderSummary Class

Work with orders in Order Management.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## OrderSummary Methods

These methods are for `OrderSummary`. All methods are static.

-   **[adjustPreview(orderSummaryId, adjustInput)](#adjustpreviewordersummaryid-adjustinput)**  


    Retrieve the expected results of adjusting the price of one or more OrderItemSummaries from an OrderSummary, without actually executing the adjustment. The response data contains the financial changes that would result from submitting the proposed adjustment.

-   **[adjustSubmit(orderSummaryId, adjustInput)](#adjustsubmitordersummaryid-adjustinput)**  


    Adjust the price of one or more OrderItemSummaries from an OrderSummary, and create corresponding change orders.

-   **[createCreditMemo(orderSummaryId, creditMemoInput)](#createcreditmemoordersummaryid-creditmemoinput)**  


    Create a credit memo to represent the refund for one or more change orders associated with an OrderSummary.

-   **[createMultipleInvoices(invoicesInput)](#createmultipleinvoicesinvoicesinput)**  


    Create Invoices to represent the charges for one or more change orders. Create Invoices for change orders that increase order amounts, such as for return fees. When you ensure the refund for a return, include the invoices for any associated return fees in the request.

-   **[ensureFundsAsync(orderSummaryId, ensureFundsInput)](#ensurefundsasyncordersummaryid-ensurefundsinput)**  


    Ensure funds for an Invoice and apply them to it and optional define a sequence to capture payments in. If needed, capture authorized funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and do not affect the background operation status.

-   **[ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](#ensurerefundsasyncordersummaryid-ensurerefundsinput)**  


    Ensure refunds for a CreditMemo or excess funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and don’t affect the background operation status.

-   **[multipleEnsureFundsAsync(multipleEnsureFundsInput)](#multipleensurefundsasyncmultipleensurefundsinput)**  


    Ensure and apply funds for one or more Invoices. If needed, capture authorized funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and do not affect the background operation status.

-   **[previewCancel(orderSummaryId, changeInput)](#previewcancelordersummaryid-changeinput)**  


    Retrieve the expected change order values for canceling one or more OrderItemSummaries from an OrderSummary, without actually executing the cancel.

-   **[previewChange(orderSummaryId, changeOrderSummaryInput)](#previewchangeordersummaryid-changeordersummaryinput)**  


    Retrieve the expected change order financial values for changing order summary fields and related entities, without executing the action.

-   **[previewReturn(orderSummaryId, changeInput)](#previewreturnordersummaryid-changeinput)**  


    Retrieve the expected change order values for a simple return of one or more OrderItemSummaries from an OrderSummary, without actually executing the return.

-   **[submitCancel(orderSummaryId, changeInput)](#submitcancelordersummaryid-changeinput)**  


    Cancel one or more OrderItemSummaries from an OrderSummary, and create a corresponding change order.

-   **[submitChange(orderSummaryId, changeOrderSummaryInput)](#submitchangeordersummaryid-changeordersummaryinput)**  


    Submit changes to an existing order summary's non-financial fields, pre-fulfillment order item summaries, and related adjustments and taxes, including custom fields.

-   **[submitReturn(orderSummaryId, changeInput)](#submitreturnordersummaryid-changeinput)**  


    Return one or more OrderItemSummaries from an OrderSummary, and create a corresponding change order. This return is a simple return that creates a change order but not a ReturnOrder.


### `adjustPreview(orderSummaryId, adjustInput)`

Retrieve the expected results of adjusting the price of one or more OrderItemSummaries from an OrderSummary, without actually executing the adjustment. The response data contains the financial changes that would result from submitting the proposed adjustment.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.AdjustOrderSummaryOutputRepresentation adjustPreview(String orderSummaryId, ConnectApi.AdjustOrderItemSummaryInputRepresentation adjustInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _adjustInput_

    - : Type: [`ConnectApi.AdjustOrderItemSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-adjust-order-item-summary.md)

      Price adjustments to order item summaries that together make up a price adjustment to an order, with options for adjusting items in the process of being fulfilled.

#### Return Value

Type: [`ConnectApi.AdjustOrderSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-adjust-order-summary-output.md)

#### Usage

When a price adjustment is applied to an OrderItemSummary, its quantities are considered in three groups:

- Pre-fulfillment

    - : QuantityAvailableToFulfill, which is equal to QuantityOrdered - QuantityCanceled - QuantityAllocated

- In-fulfillment

    - : QuantityAllocated - QuantityFulfilled

- Post-fulfillment

    - : QuantityAvailableToReturn, which is equal to QuantityFulfilled - QuantityReturnInitiated

You can apply adjustments to these groups in three different ways, controlled by the _allocatedItemsChangeOrderType_ input property:

-   Distribute the adjustment evenly between pre-fulfillment and post-fulfillment quantities. Ignore in-fulfillment quantities. Submitting the adjustment would create one change order for the adjustments to pre-fulfillment quantities and one change order for the adjustments to post-fulfillment quantities.
-   Distribute the adjustment evenly between pre-fulfillment, in-fulfillment, and post-fulfillment quantities. Submitting the adjustment would create one change order for the adjustments to both pre-fulfillment and in-fulfillment quantities, and one change order for the adjustments to post-fulfillment quantities.
-   Distribute the adjustment evenly between pre-fulfillment, in-fulfillment, and post-fulfillment quantities. Submitting the adjustment would create one change order for the adjustments to pre-fulfillment quantities, one change order for the adjustments to in-fulfillment quantities, and one change order for the adjustments to post-fulfillment quantities.

**See Also**  


-   [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createcreditmemoordersummaryid-creditmemoinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [adjustSubmit(orderSummaryId, adjustInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#adjustsubmitordersummaryid-adjustinput)

### `adjustSubmit(orderSummaryId, adjustInput)`

Adjust the price of one or more OrderItemSummaries from an OrderSummary, and create corresponding change orders.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.AdjustOrderSummaryOutputRepresentation adjustSubmit(String orderSummaryId, ConnectApi.AdjustOrderItemSummaryInputRepresentation adjustInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _adjustInput_

    - : Type: [`ConnectApi.AdjustOrderItemSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-adjust-order-item-summary.md)

      Price adjustments to order item summaries that together make up a price adjustment to an order, with options for adjusting items in the process of being fulfilled.

#### Return Value

Type: [`ConnectApi.AdjustOrderSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-adjust-order-summary-output.md)

#### Usage

When a price adjustment is applied to an OrderItemSummary, its quantities are considered in three groups:

- Pre-fulfillment

    - : QuantityAvailableToFulfill, which is equal to QuantityOrdered - QuantityCanceled - QuantityAllocated

- In-fulfillment

    - : QuantityAllocated - QuantityFulfilled

- Post-fulfillment

    - : QuantityAvailableToReturn, which is equal to QuantityFulfilled - QuantityReturnInitiated

You can apply adjustments to these groups in three different ways, controlled by the _allocatedItemsChangeOrderType_ input property:

-   Distribute the adjustment evenly between pre-fulfillment and post-fulfillment quantities. Ignore in-fulfillment quantities. Create one change order for the adjustments to pre-fulfillment quantities and one change order for the adjustments to post-fulfillment quantities.
-   Distribute the adjustment evenly between pre-fulfillment, in-fulfillment, and post-fulfillment quantities. Create one change order for the adjustments to both pre-fulfillment and in-fulfillment quantities, and one change order for the adjustments to post-fulfillment quantities.
-   Distribute the adjustment evenly between pre-fulfillment, in-fulfillment, and post-fulfillment quantities. Create one change order for the adjustments to pre-fulfillment quantities, one change order for the adjustments to in-fulfillment quantities, and one change order for the adjustments to post-fulfillment quantities.

After submitting a price adjustment, process refunds as appropriate:

-   If the discount only applied to OrderItemSummaries for which payment hasn’t been captured, it doesn’t require a refund. This situation normally applies to OrderItemSummaries in the US that haven’t been fulfilled.
-   If the discount applied to OrderItemSummaries that haven’t been fulfilled and for which payment has been captured, process a refund. In this case, pass the _totalExcessFundsAmount_ from the output representation to the [`ensureRefundsAsync()`](#ensurerefundsasyncordersummaryid-ensurerefundsinput) method.
-   If the discount applied to OrderItemSummaries that have been fulfilled, process a refund. Pass the _postFulfillmentChangeOrderId_ from the output representation to the [`createCreditMemo()`](#createcreditmemoordersummaryid-creditmemoinput) method, then pass the CreditMemo to the [`ensureRefundsAsync()`](#ensurerefundsasyncordersummaryid-ensurerefundsinput) method.
-   If the discount applied to both fulfilled and unfulfilled OrderItemSummaries for which payment has been captured, process both refunds. Pass the _postFulfillmentChangeOrderId_ from the output representation to the [`createCreditMemo()`](#createcreditmemoordersummaryid-creditmemoinput) method, then pass the credit memo and the _totalExcessFundsAmount_ from the output representation to the [`ensureRefundsAsync()`](#ensurerefundsasyncordersummaryid-ensurerefundsinput) method.

**See Also**  


-   [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createcreditmemoordersummaryid-creditmemoinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [adjustPreview(orderSummaryId, adjustInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#adjustpreviewordersummaryid-adjustinput)

### `createCreditMemo(orderSummaryId, creditMemoInput)`

Create a credit memo to represent the refund for one or more change orders associated with an OrderSummary.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreateCreditMemoOutputRepresentation createCreditMemo(String orderSummaryId, ConnectApi.CreateCreditMemoInputRepresentation creditMemoInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _creditMemoInput_

    - : Type: [`ConnectApi.CreateCreditMemoInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-create-credit-memo.md)

      The list of change order IDs.

#### Return Value

Type: [`ConnectApi.CreateCreditMemoOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-create-credit-memo-output.md)

### `createMultipleInvoices(invoicesInput)`

Create Invoices to represent the charges for one or more change orders. Create Invoices for change orders that increase order amounts, such as for return fees. When you ensure the refund for a return, include the invoices for any associated return fees in the request.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreateMultipleInvoicesFromChangeOrdersOutputRepresentation createMultipleInvoices(ConnectApi.CreateMultipleInvoicesFromChangeOrdersInputRepresentation invoicesInput)`



#### Parameters

- _invoicesInput_

    - : Type: [`ConnectApi.CreateMultipleInvoicesFromChangeOrdersInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-create-multiple-invoices-from-change-orders.md)

      Data about the change orders to create Invoices for.

#### Return Value

Type: [`ConnectApi.CreateMultipleInvoicesFromChangeOrdersOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-create-multiple-invoices-from-change-orders-output.md)

**See Also**  


-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)
-   [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#createreturnorderreturnorderinput)
-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

### `ensureFundsAsync(orderSummaryId, ensureFundsInput)`

Ensure funds for an Invoice and apply them to it and optional define a sequence to capture payments in. If needed, capture authorized funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and do not affect the background operation status.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.EnsureFundsAsyncOutputRepresentation ensureFundsAsync(String orderSummaryId, ConnectApi.EnsureFundsAsyncInputRepresentation ensureFundsInput)`



#### Parameters

- _isConsiderReservedBalanceAmount_

    - : Type: Boolean

      If true, the reserved balance amount is used for the Order Summary to fund the invoice. If not enough reserved balance amount, any available balance that isn’t reserved by another Order Summary is used. If false, any available balance is used.

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _ensureFundsInput_

    - : Type: [`ConnectApi.EnsureFundsAsyncInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-ensure-funds-async.md)

      The ID of the Invoice. If multiple payments are allowed, you can also specify a sequence to capture payments for the invoice.

#### Return Value

Type: [`ConnectApi.EnsureFundsAsyncOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-ensure-funds-async-output.md)

#### Usage

This method checks the OrderPaymentSummaries associated with the specified OrderSummary for funds to apply to the Invoice balance following this logic:

**note:** If multiple OrderPaymentSummaries have equal `BalanceAmount` values, their order of selection is random.

1.  Verify that the Invoice balance doesn’t exceed the total `BalanceAmount` of all the OrderPaymentSummaries associated with the OrderSummary.
2.  If an OrderPaymentSummary has a `BalanceAmount` equal to the Invoice balance, apply the funds from that OrderPaymentSummary.
3.  If no exact match was found, apply funds from the OrderPaymentSummary with the largest `BalanceAmount`.
4.  If the Invoice still has a balance to ensure, repeat steps 2 and 3 until the full balance is ensured or no captured funds remain.
5.  If the Invoice still has a balance, look for an OrderPaymentSummary with an authorized amount equal to the remaining Invoice balance. If one exists, capture and apply the funds from that OrderPaymentSummary.
6.  If no exact match was found, capture and apply funds from the OrderPaymentSummary with the largest authorized amount.
7.  If the Invoice still has a balance to ensure, repeat steps 5 and 6 until the full balance is ensured.

**note:** If the method creates a payment, the payment record’s ClientContext value isn’t predictable. Don't use it in custom logic.

**See Also**  


-   [multipleEnsureFundsAsync(multipleEnsureFundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#multipleensurefundsasyncmultipleensurefundsinput)

### `ensureRefundsAsync(orderSummaryId, ensureRefundsInput)`

Ensure refunds for a CreditMemo or excess funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and don’t affect the background operation status.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.EnsureRefundsAsyncOutputRepresentation ensureRefundsAsync(String orderSummaryId, ConnectApi.EnsureRefundsAsyncInputRepresentation ensureRefundsInput)`



#### Parameters

- _isConsiderReservedBalanceAmount_

    - : Type: Boolean

      If true, the refundable amount is used to open the payment balance for the reservedBalanceAmount in the Order Payment Summaries. The remaining refundable amount considers the sequence of order payment summaries, if provided. If false, any reserved balance amount for exchanges is refunded.

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _ensureRefundsInput_

    - : Type: [`ConnectApi.EnsureRefundsAsyncInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-ensure-refunds-async.md)

      ID of a credit memo to ensure refunds for, an amount of excess funds to refund, or both. At least one is required. Also includes any invoices for fees that reduce the refund amount, such as return fees. If multiple payment methods are available, you can specify how to distribute the refund.

#### Return Value

Type: [`ConnectApi.EnsureRefundsAsyncOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-ensure-refunds-async-output.md)

#### Usage

This method applies the refund to the OrderPaymentSummaries associated with the specified OrderSummary following this logic.

**note:** If multiple OrderPaymentSummaries have equal `AvailableToRefund` amounts, their order of selection is random.

1.  Verify that the CreditMemo balance and excess funds amount don't exceed the total `AvailableToRefund` amount of all the OrderPaymentSummaries associated with the OrderSummary.
2.  If `sequences` is specified, follow these steps.

    1.  Traverse the `sequences` list in order and apply the specified refund amounts to the specified OrderPaymentSummaries.
    2.  If the specified CreditMemo and excess funds are fully refunded, or if `isAllowPartial` is true, then the action stops here.
3.  If a CreditMemo is specified, follow these steps.

    1.  If an OrderPaymentSummary has an `AvailableToRefund` amount matching the CreditMemo’s remaining balance, apply the refund to that payment.
    2.  If no exact match was found but one or more OrderPaymentSummary has a large enough `AvailableToRefund` amount to cover the balance, use the OrderPaymentSummary with the smallest `AvailableToRefund` amount.
    3.  If no single OrderPaymentSummary has a large enough `AvailableToRefund` amount, use multiple OrderPaymentSummaries in descending order of `AvailableToRefund` amount. This ensures the fewest OrderPaymentSummaries are used.
4.  If only one OrderPaymentSummary is specified but has multiple payments, follow these steps.

    1.  If a payment has an amount matching the CreditMemo’s remaining balance, apply the refund to that payment.
    2.  If no exact match was found but one or more payment has a large enough amount to cover the balance, use the payment with the smallest amount.
    3.  If no single payment has a large enough amount, use multiple payments in descending order of amount. This ensures the fewest payments are used.
5.  If an excess funds amount is specified, follow these steps.

    1.  Examine those OrderPaymentSummaries. If one has an `AvailableToRefund` amount matching the excess funds amount, apply the refund to that OrderPaymentSummary.
    2.  If no exact match was found but one or more OrderPaymentSummary has a large enough `AvailableToRefund` amount to cover the balance, use the OrderPaymentSummary with the smallest `AvailableToRefund` amount.
    3.  If no single OrderPaymentSummary has a large enough `AvailableToRefund` amount, use multiple OrderPaymentSummaries in descending order of `AvailableToRefund` amount. This ensures the fewest OrderPaymentSummaries are used.

**note:** If the method creates a refund, the refund record’s ClientContext value isn’t predictable. Don't use it in custom logic.

**See Also**  


-   [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#createreturnorderreturnorderinput)
-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)
-   [createMultipleInvoices(invoicesInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createmultipleinvoicesinvoicesinput)

### `multipleEnsureFundsAsync(multipleEnsureFundsInput)`

Ensure and apply funds for one or more Invoices. If needed, capture authorized funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and do not affect the background operation status.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.MultipleAsyncOutputRepresentation multipleEnsureFundsAsync(ConnectApi.MultipleEnsureFundsAsyncInputRepresentation multipleEnsureFundsInput)`



#### Parameters

- _multipleEnsureFundsInput_

    - : Type: [`ConnectApi.MultipleEnsureFundsAsyncInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-multiple-ensure-funds-async.md)

      List of Invoices and the associated OrderSummaries.

#### Return Value

Type: [`ConnectApi.MultipleAsyncOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-multiple-async-output.md)

#### Usage

For each Invoice in the request, this method checks the OrderPaymentSummaries associated with the specified OrderSummary for funds to apply to the Invoice balance following this logic.

**note:** If multiple OrderPaymentSummaries have equal `BalanceAmount` values, their order of selection is random.

1.  Verify that the Invoice balance doesn’t exceed the total `BalanceAmount` of all the OrderPaymentSummaries associated with the OrderSummary.
2.  If an OrderPaymentSummary has a `BalanceAmount` equal to the invoice balance, apply the funds from that OrderPaymentSummary.
3.  If no exact match was found, apply funds from the OrderPaymentSummary with the largest `BalanceAmount`.
4.  If the Invoice still has a balance to ensure, repeat steps 2 and 3 until the full balance is ensured or no captured funds remain.
5.  If the Invoice still has a balance, look for an OrderPaymentSummary with an authorized amount equal to the remaining Invoice balance. If one exists, capture and apply the funds from that OrderPaymentSummary.
6.  If no exact match was found, capture and apply funds from the OrderPaymentSummary with the largest authorized amount.
7.  If the Invoice still has a balance to ensure, repeat steps 5 and 6 until the full balance is ensured.

**note:** If the method creates a payment, the payment record’s ClientContext value isn’t predictable. Don't use it in custom logic.

**See Also**  


-   [ensureFundsAsync(orderSummaryId, ensureFundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurefundsasyncordersummaryid-ensurefundsinput)

### `previewCancel(orderSummaryId, changeInput)`

Retrieve the expected change order values for canceling one or more OrderItemSummaries from an OrderSummary, without actually executing the cancel.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PreviewCancelOutputRepresentation previewCancel(String orderSummaryId, ConnectApi.ChangeInputRepresentation changeInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _changeInput_

    - : Type: [`ConnectApi.ChangeInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-change.md)

      A list of changes to OrderItemSummaries that make up an order change, such as a cancel or return.

#### Return Value

Type: [`ConnectApi.PreviewCancelOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-preview-cancel-output.md)

**See Also**  


-   [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createcreditmemoordersummaryid-creditmemoinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [submitCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitcancelordersummaryid-changeinput)

### `previewChange(orderSummaryId, changeOrderSummaryInput)`

Retrieve the expected change order financial values for changing order summary fields and related entities, without executing the action.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PreviewChangeOrderSummaryOutputRepresentation previewChange(String orderSummaryId, ConnectApi.ChangeOrderSummaryInputRepresentation changeOrderSummaryInput)`



#### Parameters

- _orderSummaryId_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      ID of the OrderSummary.

- _changeOrderSummaryInput_

    - : Type: [`ConnectApi.ChangeOrderSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-change-order-summary.md)

      A change to an order summary. There are several general validations for this input. The maximum number of changes allowed per request is 100. You must include at least one change for an entity, and each change that's associated with an entity counts as one change. You can modify only order item summaries in Ordered status.

#### Return Value

Type: [`ConnectApi.PreviewChangeOrderSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-preview-change-order-summary-output.md)

**See Also**  


-   [submitChange(orderSummaryId, changeOrderSummaryInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitchangeordersummaryid-changeordersummaryinput)

### `previewReturn(orderSummaryId, changeInput)`

Retrieve the expected change order values for a simple return of one or more OrderItemSummaries from an OrderSummary, without actually executing the return.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PreviewReturnOutputRepresentation previewReturn(String orderSummaryId, ConnectApi.ChangeInputRepresentation changeInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _changeInput_

    - : Type: [`ConnectApi.ChangeInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-change.md)

      A list of changes to OrderItemSummaries that make up an order change, such as a cancel or return.

#### Return Value

Type: [`ConnectApi.PreviewReturnOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-preview-return-output.md)

**See Also**  


-   [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createcreditmemoordersummaryid-creditmemoinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [submitReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitreturnordersummaryid-changeinput)

### `submitCancel(orderSummaryId, changeInput)`

Cancel one or more OrderItemSummaries from an OrderSummary, and create a corresponding change order.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SubmitCancelOutputRepresentation submitCancel(String orderSummaryId, ConnectApi.ChangeInputRepresentation changeInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _changeInput_

    - : Type: [`ConnectApi.ChangeInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-change.md)

      A list of changes to OrderItemSummaries that make up an order change, such as a cancel or return.

#### Return Value

Type: [`ConnectApi.SubmitCancelOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-submit-cancel-output.md)

**See Also**  


-   [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createcreditmemoordersummaryid-creditmemoinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [previewCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewcancelordersummaryid-changeinput)

### `submitChange(orderSummaryId, changeOrderSummaryInput)`

Submit changes to an existing order summary's non-financial fields, pre-fulfillment order item summaries, and related adjustments and taxes, including custom fields.

#### API Version

66.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.SubmitChangeOrderSummaryOutputRepresentation submitChange(String orderSummaryId, ConnectApi.ChangeOrderSummaryInputRepresentation changeOrderSummaryInput)`



#### Parameters

- _orderSummaryId_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      ID of the OrderSummary.

- _changeOrderSummaryInput_

    - : Type: [`ConnectApi.ChangeOrderSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-change-order-summary.md)

      A change to an order summary. There are several general validations for this input. The maximum number of changes allowed per request is 100. You must include at least one change for an entity, and each change that's associated with an entity counts as one change. You can modify only order item summaries in Ordered status.

#### Return Value

Type: [`ConnectApi.SubmitChangeOrderSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-submit-change-order-summary-output.md)

**See Also**  


-   [previewChange(orderSummaryId, changeOrderSummaryInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewchangeordersummaryid-changeordersummaryinput)

### `submitReturn(orderSummaryId, changeInput)`

Return one or more OrderItemSummaries from an OrderSummary, and create a corresponding change order. This return is a simple return that creates a change order but not a ReturnOrder.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SubmitReturnOutputRepresentation submitReturn(String orderSummaryId, ConnectApi.ChangeInputRepresentation changeInput)`



#### Parameters

- _orderSummaryId_

    - : Type: String

      ID of the OrderSummary.

- _changeInput_

    - : Type: [`ConnectApi.ChangeInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-change.md)

      A list of changes to OrderItemSummaries that make up an order change, such as a cancel or return.

#### Return Value

Type: [`ConnectApi.SubmitReturnOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-submit-return-output.md)

#### Usage

After submitting a return, process a refund. Pass the _changeOrderId_ from the output representation to the [`createCreditMemo()`](#createcreditmemoordersummaryid-creditmemoinput) method, then pass the credit memo to the [`ensureRefundsAsync()`](#ensurerefundsasyncordersummaryid-ensurerefundsinput) method.

**See Also**  


-   [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createcreditmemoordersummaryid-creditmemoinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [previewReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewreturnordersummaryid-changeinput)

