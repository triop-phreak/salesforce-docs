---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ad6c1ddbe6516b321ef20800bb8fdad2d7337a5fc3e76a8b1e7e7f63a036ee7
title: PaymentsBilling Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/paymentsbilling/apex-connectapi-paymentsbilling-static-methods.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-paymentsbilling-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe09b5dca61d714188c9137a2a4321a097352b34854d5c0742f2534f0d7b8eb
products:
  - Revenue Cloud
---

# PaymentsBilling Class

Use the PaymentsBilling class to allocate the balance of a payment to reduce the balance of an invoice. Additionally, revert the application of a payment line from an invoice.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## PaymentsBilling Methods

These methods are for `PaymentsBilling`. All methods are static.

-   **[applyPaymentLine(PaymentLineApplyInput, paymentId)](#applypaymentlinepaymentlineapplyinput-paymentid)**  


    Allocate the balance of a payment to reduce the balance of an invoice. The response includes an ID of the payment line invoice that represents the payment balance allocated against the invoice.

-   **[applyRefundLine(RefundLineApplyInput, refundId)](#applyrefundlinerefundlineapplyinput-refundid)**  


    Make a refund transaction against a payment.

-   **[unapplyPaymentLine(PaymentLineUnapplyInput, paymentId, paymentLineId)](#unapplypaymentlinepaymentlineunapplyinput-paymentid-paymentlineid)**  


    Revert the application of a payment line from an invoice, and return the payment and invoices to their pre-application state. Use this method if you need to correct an input during the payment application process.

-   **[unapplyPaymentLine(PaymentLineUnapplyInput, paymentLineId)](#unapplypaymentlinepaymentlineunapplyinput-paymentlineid)**  


    Revert the application of a payment line from an invoice, and return the payment and invoices to their pre-application state. Use this method if you need to correct an input during the payment application process.


### `applyPaymentLine(PaymentLineApplyInput, paymentId)`

Allocate the balance of a payment to reduce the balance of an invoice. The response includes an ID of the payment line invoice that represents the payment balance allocated against the invoice.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PaymentLineApplyResponse applyPaymentLine(ConnectApi.PaymentLineApplyRequest PaymentLineApplyInput, String paymentId)`



#### Parameters

**_PaymentLineApplyInput_**

Type: [`ConnectApi.PaymentLineApplyRequest`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-payment-line-apply.md)

Input representation of the payment line details.

**_paymentId_**

Type: String

ID of the payment record.

#### Return Value

Type: [`ConnectApi.PaymentLineApplyResponse`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-payment-line-apply-output.md)

#### Usage

Use the Commerce Payments APIs to send your payment and refund details to external payment gateways for processing against a customer's bank. See [Commerce Payments resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm) to check the APIs for payment gateways, payment captures, and payment authorizations.

### `applyRefundLine(RefundLineApplyInput, refundId)`

Make a refund transaction against a payment.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RefundLineApplyResponse applyRefundLine(ConnectApi.RefundLineApplyRequest RefundLineApplyInput, String refundId)`



#### Parameters

**_RefundLineApplyInput_**

Type: [`ConnectApi.RefundLineApplyRequest`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-refund-line-apply.md)

Input representation of the details of a transaction refund request. This representation outlines the properties of a refund, including the refund amount and ID of the payment or credit memo record that the refund is applied to.

**_refundId_**

Type: String

ID of the refund record.

#### Return Value

Type: [`ConnectApi.RefundLineApplyResponse`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-refund-line-apply-output.md)

### `unapplyPaymentLine(PaymentLineUnapplyInput, paymentId, paymentLineId)`

Revert the application of a payment line from an invoice, and return the payment and invoices to their pre-application state. Use this method if you need to correct an input during the payment application process.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PaymentLineUnapplyResponse unapplyPaymentLine(ConnectApi.PaymentLineUnapplyRequest PaymentLineUnapplyInput, String paymentId, String paymentLineId)`



#### Parameters

**_PaymentLineUnapplyInput_**

Type: [`ConnectApi.PaymentLineUnapplyRequest`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-payment-line-unapply.md)

Input representation of the payment line details.

**_paymentId_**

Type: String

ID of the payment record.

**_paymentLineId_**

Type: String

ID of the payment line record.

#### Return Value

Type: [`ConnectApi.PaymentLineUnapplyResponse`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-payment-line-unapply-output.md)

#### Usage

Use the Commerce Payments APIs to send your payment and refund details to external payment gateways for processing against a customer's bank. See [Commerce Payments resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm) to check the APIs for payment gateways, payment captures, and payment authorizations.

### `unapplyPaymentLine(PaymentLineUnapplyInput, paymentLineId)`

Revert the application of a payment line from an invoice, and return the payment and invoices to their pre-application state. Use this method if you need to correct an input during the payment application process.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PaymentLineUnapplyResponse unapplyPaymentLine(ConnectApi.PaymentLineUnapplyRequest PaymentLineUnapplyInput, String paymentLineId)`



#### Parameters

**_PaymentLineUnapplyInput_**

Type: [`ConnectApi.PaymentLineUnapplyRequest`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-payment-line-unapply.md)

Input representation of the payment line details.

**_paymentLineId_**

Type: String

ID of the payment line record.

#### Return Value

Type: [`ConnectApi.PaymentLineUnapplyResponse`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-payment-line-unapply-output.md)

#### Usage

Use the Commerce Payments APIs to send your payment and refund details to external payment gateways for processing against a customer's bank. See [Commerce Payments resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm) to check the APIs for payment gateways, payment captures, and payment authorizations.

