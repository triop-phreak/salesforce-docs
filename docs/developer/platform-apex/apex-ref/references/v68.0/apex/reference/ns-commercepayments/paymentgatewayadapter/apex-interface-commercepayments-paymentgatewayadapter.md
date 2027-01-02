---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b377f7af95b9f8c41743e23ceaf1034eda98f099f836717197beeb03210191f5
title: PaymentGatewayAdapter Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/paymentgatewayadapter/apex-interface-commercepayments-paymentgatewayadapter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-commercepayments-paymentgatewayadapter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa70bf2cae6451b0b733d039d26ab344874e1885ba5daf888a469752e321b89f
products:
  - Salesforce Platform
---

# PaymentGatewayAdapter Interface

`PaymentGatewayAdapters` can implement this interface in order to process requests.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

-   **[PaymentGatewayAdapter Methods](#paymentgatewayadapter-methods)**  


## PaymentGatewayAdapter Methods

The following are methods for `PaymentGatewayAdapter`.

-   **[processRequest(var1)](#processrequestvar1)**  


    The entry point for processing payment requests. Returns the response from the payment gateway.


### `processRequest(var1)`

The entry point for processing payment requests. Returns the response from the payment gateway.

#### Signature

`global commercepayments.GatewayResponse processRequest(commercepayments.PaymentGatewayContext var1)`



#### Parameters

-   **_var1_**: Type: [commercepayments.PaymentGatewayContext](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PaymentGatewayContext.htm#apex_class_commerce_payments_PaymentGatewayContext) You can retrieve the request type and the request from the Context object.

#### Return Value

Type: commercepayments.GatewayResponse

The response from the payment gateway.

