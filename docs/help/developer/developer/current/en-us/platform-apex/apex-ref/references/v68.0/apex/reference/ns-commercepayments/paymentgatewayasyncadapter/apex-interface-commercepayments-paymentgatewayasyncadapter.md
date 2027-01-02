---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db81e874424a612edff8cb77ae5571fff837640a9a8c185a220f3c7687d1aec8
title: PaymentGatewayAsyncAdapter Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/paymentgatewayasyncadapter/apex-interface-commercepayments-paymentgatewayasyncadapter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-commercepayments-paymentgatewayasyncadapter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6383db417fa3cce47554ecaeeb2bac0ca2f4f711dcb1eebd6396617d0ba8c407
products:
  - Salesforce Platform
---

# PaymentGatewayAsyncAdapter Interface

Implement the interface to allow customers to process payments asynchronously.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Implementing an asynchronous adapter also requires the `processNotification` method from the [GatewayNotificationResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/gatewaynotificationresponse/apex-class-commercepayments-gatewaynotificationresponse.md#gatewaynotificationresponse-class) class.

## Example


```apex
global with sharing class SampleAsyncAdapter 
        implements commercepayments.PaymentGatewayAsyncAdapter, 
        commercepayments.PaymentGatewayAdapter {
        
        global SampleAsyncAdapter() {
        }
        
        global commercepayments.GatewayResponse processRequest(
        commercepayments.paymentGatewayContext gatewayContext) {
        }
        
        global commercepayments.GatewayNotificationResponse processNotification(
        commercepayments.PaymentGatewayNotificationContext gatewayNotificationContext) {
        }
        }
      
```

-   **[PaymentGatewayAsyncAdapter Methods](#paymentgatewayasyncadapter-methods)**  

-   **[PaymentGatewayAsyncAdapter Example Implementation](#paymentgatewayasyncadapter-example-implementation)**  


## PaymentGatewayAsyncAdapter Methods

The following are methods for `PaymentGatewayAsyncAdapter`.

-   **[processNotification(paymentGatewayNotificationContext)](#processnotificationpaymentgatewaynotificationcontext)**  


    Entry point for processing notifications from payment gateways.


### processNotification(paymentGatewayNotificationContext)

Entry point for processing notifications from payment gateways.

#### Signature

`global commercepayments.GatewayNotificationResponse processNotification(commercepayments.PaymentGatewayNotificationContext var1)`



#### Parameters

-   **_paymentGatewayNotificationContext_**: Type: [PaymentGatewayNotificationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewaynotificationcontext/apex-class-commercepayments-paymentgatewaynotificationcontext.md#paymentgatewaynotificationcontext-class) The `PaymentGatewayNotificationContext` object wraps all the information related to a gateway notification.

#### Return Value

Type: [GatewayNotificationResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/gatewaynotificationresponse/apex-class-commercepayments-gatewaynotificationresponse.md#gatewaynotificationresponse-class)

When the payment gateway sends a notification to the payments platform, the platform responds with a `GatewayNotificationResponse` indicating whether the platform succeeded or failed at receiving the notification.

## PaymentGatewayAsyncAdapter Example Implementation

This is a sample implementation of the `commercepayments.PaymentGatewayAsyncAdapter` interface.


```apex
global with sharing class AdyenAdapter implements commercepayments.PaymentGatewayAsyncAdapter, commercepayments.PaymentGatewayAdapter {
    global AdyenAdapter() {}
    
    global commercepayments.GatewayResponse processRequest(commercepayments.paymentGatewayContext gatewayContext) {
    }
    
    global commercepayments.GatewayNotificationResponse processNotification(commercepayments.PaymentGatewayNotificationContext gatewayNotificationContext) {
    }
}

commercepayments.RequestType requestType = gatewayContext.getPaymentRequestType();
if (requestType == commercepayments.RequestType.Capture) {
    req.setEndpoint('/pal/servlet/Payment/v52/capture');
    body = buildCaptureRequest((commercepayments.CaptureRequest)gatewayContext.getPaymentRequest());
} else if (requestType == commercepayments.RequestType.ReferencedRefund) {
    req.setEndpoint('/pal/servlet/Payment/v52/refund');
    body = buildRefundRequest((commercepayments.ReferencedRefundRequest)gatewayContext.getPaymentRequest());
}

req.setBody(body);
req.setMethod('POST');
commercepayments.PaymentsHttp http = new commercepayments.PaymentsHttp();
HttpResponse res = null;
try {
    res = http.send(req);
} catch(CalloutException ce) {
    commercepayments.GatewayErrorResponse error = new commercepayments.GatewayErrorResponse('500', ce.getMessage());
    return error;
}

if ( requestType == commercepayments.RequestType.Capture) {
    response =  createCaptureResponse(res);
} else if ( requestType == commercepayments.RequestType.ReferencedRefund) {
    response =  createRefundResponse(res);
}
return response;

commercepayments.PaymentGatewayNotificationRequest notificationRequest = gatewayNotificationContext.getPaymentGatewayNotificationRequest();
Blob request = notificationRequest.getRequestBody();
Map<String, Object> jsonReq = (Map<String, Object>)JSON.deserializeUntyped(request.toString());
List<Object> notificationItems = (List<Object>)jsonReq.get('notificationItems');
Map<String, Object> notificationRequestItem =
    (Map<String, Object>)((Map<String, Object>)notificationItems[0]).get('NotificationRequestItem');
Boolean success = Boolean.valueOf(notificationRequestItem.get('success'));
String pspReference = (String)notificationRequestItem.get('pspReference');
String eventCode = (String)notificationRequestItem.get('eventCode');
Double amount = (Double)((Map<String, Object>)notificationRequestItem.get('amount')).get('value');

commercepayments.NotificationStatus notificationStatus = null;
if (success) {
    notificationStatus = commercepayments.NotificationStatus.Success;
} else {
    notificationStatus = commercepayments.NotificationStatus.Failed;
}
commercepayments.BaseNotification notification = null;
if ('CAPTURE'.equals(eventCode)) {
    notification = new commercepayments.CaptureNotification();
} else if ('REFUND'.equals(eventCode)) {
    notification = new commercepayments.ReferencedRefundNotification();
}
notification.setStatus(notificationStatus);
notification.setGatewayReferenceNumber(pspReference);
notification.setAmount(amount);

commercepayments.NotificationSaveResult saveResult = commercepayments.NotificationClient.record(notification);

commercepayments.GatewayNotificationResponse gnr = new commercepayments.GatewayNotificationResponse();
if (saveResult.isSuccess()) {
    system.debug('Notification accepted by platform');
} else {
    system.debug('Errors in the result '+ Blob.valueOf(saveResult.getErrorMessage()));
}
gnr.setStatusCode(200);
gnr.setResponseBody(Blob.valueOf('[accepted]'));
return gnr;
```

