---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed25cd5c30fea543c0c4baaa634d893653d6416ee6a2caab10b69b1044eb01b5
title: ProcessPaymentStatusHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/processpaymentstatushandler/apex-interface-richmessaging-processpaymentstatushandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-richmessaging-processpaymentstatushandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f77104093accb769f75b23c4f84dad402c5e6d28b17c1e02b9a51d71be2b8d3
products:
  - Salesforce Platform
---

# ProcessPaymentStatusHandler Interface

Interface used to process payment status updates.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessPaymentStatusHandler Methods](#processpaymentstatushandler-methods)**  

-   **[ProcessPaymentStatusHandler Example Implementation](#processpaymentstatushandler-example-implementation)**  


## ProcessPaymentStatusHandler Methods

The following are methods for `ProcessPaymentStatusHandler`.

-   **[processPaymentStatus(var1)](#processpaymentstatusvar1)**  


    Processes a payment status update.


### `processPaymentStatus(var1)`

Processes a payment status update.

#### Signature

`public RichMessaging.ProcessPaymentStatusResult processPaymentStatus(RichMessaging.ProcessPaymentStatusRequest var1)`



#### Parameters

-   **_var1_**: Type: [RichMessaging.ProcessPaymentStatusRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentstatusrequest/apex-class-richmessaging-processpaymentstatusrequest.md#processpaymentstatusrequest-class) The payment status request.

#### Return Value

Type: [RichMessaging.ProcessPaymentStatusResult](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentstatusresult/apex-class-richmessaging-processpaymentstatusresult.md#processpaymentstatusresult-class)

## ProcessPaymentStatusHandler Example Implementation

This is an example implementation of the `RichMessaging.ProcessPaymentStatusHandler` interface.


```apex
global class MyProcessPaymentStatusHandler implements Richmessaging.ProcessPaymentStatusHandler {

   global RichMessaging.ProcessPaymentStatusResult processPaymentStatus(RichMessaging.ProcessPaymentStatusRequest request) {

       // logic to process payment status

       return new RichMessaging.ProcessPaymentStatusResult(true);
   }
}

```

