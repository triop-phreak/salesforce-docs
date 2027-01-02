---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d83ad3b0099c95dbaa34f90447ba0d17eb71e07245ba00bf0294bc7e8f079b27
title: PaymentGatewayNotificationContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/paymentgatewaynotificationcontext/apex-class-commercepayments-paymentgatewaynotificationcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentgatewaynotificationcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceff5332c32fc6a80355212c6a8245306d7f316762326284da0cd35db60d477c
products:
  - Salesforce Platform
---

# PaymentGatewayNotificationContext Class

Wraps the information related to a gateway notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class is used with asynchronous payments. It wraps all of the information related to a notification from the payment gateway. The payments platform provides its context to the payment gateway adapters.

The constructor of this class takes no arguments. For example:

`CommercePayments.PaymentGatewayNotificationContext pgnc = new CommercePayments.PaymentGatewayNotificationContext();`

## Example


```apex
global commercepayments.GatewayNotificationResponse 
processNotification(commercepayments.PaymentGatewayNotificationContext gatewayNotificationContext) {
commercepayments.PaymentGatewayNotificationRequest notificationRequest = gatewayNotificationContext.getPaymentGatewayNotificationRequest();
}
```

-   **[PaymentGatewayNotificationContext Methods](#paymentgatewaynotificationcontext-methods)**  


## PaymentGatewayNotificationContext Methods

The following are methods for `PaymentGatewayNotificationContext`.

-   **[getPaymentGatewayNotificationRequest()](#getpaymentgatewaynotificationrequest)**  


    Returns the payment gateway’s notification request.


### getPaymentGatewayNotificationRequest()

Returns the payment gateway’s notification request.

#### Signature

`global commercepayments.PaymentGatewayNotificationRequest getPaymentGatewayNotificationRequest()`



#### Return Value

Type: [PaymentGatewayNotificationRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewaynotificationrequest/apex-class-commercepayments-paymentgatewaynotificationrequest.md#paymentgatewaynotificationrequest-class)

