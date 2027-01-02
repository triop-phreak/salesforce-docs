---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dbc86da51e32565fec3a86fbe17a878a6dcdd994d9fb72cdb221d6517179f0a
title: ProcessPaymentHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/processpaymenthandler/apex-interface-richmessaging-processpaymenthandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-richmessaging-processpaymenthandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d7fc5c986776063c2ba77b5f0ce5b8923e2edb186d039aecfbcda03f548bd35
products:
  - Salesforce Platform
---

# ProcessPaymentHandler Interface

Interface used to process payment requests.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessPaymentHandler Methods](#processpaymenthandler-methods)**  

-   **[ProcessPaymentHandler Example Implementation](#processpaymenthandler-example-implementation)**  


## ProcessPaymentHandler Methods

The following are methods for `ProcessPaymentHandler`.

-   **[processPaymentRequest(var1)](#processpaymentrequestvar1)**  


    Processes a payment request.


### `processPaymentRequest(var1)`

Processes a payment request.

#### Signature

`public RichMessaging.ProcessPaymentResult processPaymentRequest(RichMessaging.ProcessPaymentRequest var1)`



#### Parameters

-   **_var1_**: Type: [RichMessaging.ProcessPaymentRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentrequest/apex-class-richmessaging-processpaymentrequest.md#processpaymentrequest-class) The payment request.

#### Return Value

Type: [RichMessaging.ProcessPaymentResult](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentresult/apex-class-richmessaging-processpaymentresult.md#processpaymentresult-class)

## ProcessPaymentHandler Example Implementation

This is an example implementation of the `RichMessaging.ProcessPaymentHandler` interface.


```apex
global class MyProcessPaymentHandler implements Richmessaging.ProcessPaymentHandler {

   global RichMessaging.ProcessPaymentResult processPaymentRequest(RichMessaging.ProcessPaymentRequest paymentRequest) {

       // TODO: Reach out to your payment processor here and return success or failure based on the result of that request

       return new RichMessaging.ProcessPaymentResult(RichMessaging.ProcessPaymentResultStatus.SUCCESS);
   }
}

```

