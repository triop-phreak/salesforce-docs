---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fafaf324076e77e928efd9cd3b7c29c7963efb21b74a6bcb20ed86da0a9941a0
title: OrderPaymentSummary Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-orderpaymentsummary-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-orderpaymentsummary-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09bef2214c4331271abee037c02ce00ff9ae21aaf26b97c70c8fcab056142552
products:
  - Salesforce Platform
---

# OrderPaymentSummary Class

Work with payments in Order Management.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## OrderPaymentSummary Methods

These methods are for `OrderPaymentSummary`. All methods are static.

-   **[createOrderPaymentSummary(orderPaymentSummaryInput)](#createorderpaymentsummaryorderpaymentsummaryinput)**  


    Create an OrderPaymentSummary for an OrderSummary. Specify a payment authorization or payments that share the same payment method. In an org with the multicurrency feature enabled, the OrderPaymentSummary inherits the CurrencyIsoCode value from the OrderSummary.


### `createOrderPaymentSummary(orderPaymentSummaryInput)`

Create an OrderPaymentSummary for an OrderSummary. Specify a payment authorization or payments that share the same payment method. In an org with the multicurrency feature enabled, the OrderPaymentSummary inherits the CurrencyIsoCode value from the OrderSummary.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreateOrderPaymentSummaryOutputRepresentation createOrderPaymentSummary(ConnectApi.CreateOrderPaymentSummaryInputRepresentation orderPaymentSummaryInput)`



#### Parameters

- _orderPaymentSummaryInput_

    - : Type: [`ConnectApi.CreateOrderPaymentSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-create-order-payment-summary.md)

      The OrderSummary and payment authorization or payments.

#### Return Value

Type: [`ConnectApi.CreateOrderPaymentSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-create-order-payment-summary-output.md)

#### Example


```apex
String orderSummaryId = '1Osxx0000004CCG';
String paymentId1 = '0a3xx0000000085AAA';
String paymentId2 = '0a3xx0000000085BBB';

ConnectApi.CreateOrderPaymentSummaryInputRepresentation orderPaymentSummaryInput = new ConnectApi.CreateOrderPaymentSummaryInputRepresentation();
orderPaymentSummaryInput.orderSummaryId = orderSummaryId;
List<String> paymentList = new List<String>();
paymentList.add(paymentId1);
paymentList.add(paymentId2);
orderPaymentSummaryInput.paymentIds = paymentList;

ConnectApi.CreateOrderPaymentSummaryOutputRepresentation result = ConnectApi.OrderPaymentSummary.createOrderPaymentSummary(orderPaymentSummaryInput);
```

