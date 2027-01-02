---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 005078c1d5154fe51bdacef52497686d2255c98837060e71430993d2e98cb571
title: ConnectApi.EnsureRefundsAsyncInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-ensure-refunds-async.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-ensure-refunds-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9fedf40b267fe8dfeea2a629373cbd06332c7a3e040d25ad709a7ce0a4db1de
products:
  - Salesforce Platform
---

# ConnectApi.EnsureRefundsAsyncInputRepresentation

ID of a credit memo to ensure refunds for, an amount of excess funds to refund, or both. At least one is required. Also includes any invoices for fees that reduce the refund amount, such as return fees. If multiple payment methods are available, you can specify how to distribute the refund.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`creditMemoId`|String|ID of the credit memo that represents a refund amount.|Either `creditMemoId` or `excessFunds​Amount` is required|48.0|
|`excessFunds​Amount`|Double|Amount of excess funds to refund.|Either `excessFunds​Amount` or `creditMemoId` is required|49.0|
|`invoicesToPay`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​InvoiceToPay​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-invoice-to-pay.md)>|List of invoices for any fees that reduce the refund, such as return fees.|Optional|56.0|
|`isAllowPartial`|Boolean|This value controls the behavior when the amounts included in the `sequences` list don’t cover the entire refund amount. If this value is false, then the default refund logic is applied to ensure the remaining refund amount. If this value is true, then the unrefunded balance remains on the credit memo. If you don’t specify a `sequences` list, this value is ignored and the default refund logic is applied. The default value is false.|Optional|56.0|
|`isReservedBalanceAmountConsidered`|Boolean|If true, the refundable amount is used to open the payment balance for the reservedBalanceAmount in the Order Payment Summaries. The remaining refundable amount considers the sequence of order payment summaries, if provided. If false, any reserved balance amount for exchanges is refunded.|Optional|59.0|
|`sequences`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Sequence​OrderPaymentSummary​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-sequence-order-payment-summary.md)>|Ordered list of refund amounts and OrderPaymentSummaries to apply them to. An OrderPaymentSummary must either belong to the order summary or be a reference to the order summary in the OrderPaymentSummaryReference entity. The process traverses this list in order and stops when it's refunded the full amount.|Optional|56.0|

**See Also**  


-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

