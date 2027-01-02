---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e24ce686888d93af48dc5d650ecb8cd411dfa765d9e3aeb0341c7cd74062ae70
title: PaymentGatewayNotificationRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/paymentgatewaynotificationrequest/apex-class-commercepayments-paymentgatewaynotificationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentgatewaynotificationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e95cb635a8b2c91a81fd71f2fd328ccb998a71518bf328bc34ce6bd1b91d3582
products:
  - Salesforce Platform
---

# PaymentGatewayNotificationRequest Class

Contains the notification request data from the gateway.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

When the payment gateway sends a notification for a payment request, the payments platform sends the notification request to the gateway adapter. If the notification payload contains an `eventCode` of `CAPTURE`, the adapter constructs a `CaptureNotification`. If the notification payload contains an `eventCode` of `REFUND`, the adapter constructs a `ReferencedRefundNotification`. If the notification payload contains `eventCode` of `AUTHORISATION`, the adapter constructs a `GatewayNotificationResponse`.

You can obtain a notification request from [`PaymentGatewayNotificationContext`](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewaynotificationcontext/apex-class-commercepayments-paymentgatewaynotificationcontext.md#paymentgatewaynotificationcontext-class) by invoking its `getPaymentGatewayNotificationRequest` method.

## Example


```apex
global commercepayments.GatewayNotificationResponse 
    processNotification(commercepayments.PaymentGatewayNotificationContext gatewayNotificationContext) {
        commercepayments.PaymentGatewayNotificationRequest notificationRequest = gatewayNotificationContext.getPaymentGatewayNotificationRequest();
}
```

-   **[PaymentGatewayNotificationRequest Properties](#paymentgatewaynotificationrequest-properties)**  

-   **[PaymentGatewayNotificationRequest Methods](#paymentgatewaynotificationrequest-methods)**  


## PaymentGatewayNotificationRequest Properties

The following are properties for `PaymentGatewayNotificationRequest`.

-   **[requestBody](#requestbody)**  


    Body of the notification request sent by the payment gateway.


### requestBody

Body of the notification request sent by the payment gateway.

#### Signature

`global Blob requestBody {get; set;}`



#### Property Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

## PaymentGatewayNotificationRequest Methods

The following are methods for `PaymentGatewayNotificationRequest`.

-   **[getHeaders()](#getheaders)**  


    Gets HTTP headers from the notification request sent by the payment gateway.

-   **[getRequestBody()](#getrequestbody)**  


    Stores the notification request body information from the payment gateway’s notification request.


### getHeaders()

Gets HTTP headers from the notification request sent by the payment gateway.

#### Signature

`global Map<String,String> getHeaders()`



#### Return Value

Type: Map\<String,String>

### getRequestBody()

Stores the notification request body information from the payment gateway’s notification request.

#### Signature

`global Blob getRequestBody()`



#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

