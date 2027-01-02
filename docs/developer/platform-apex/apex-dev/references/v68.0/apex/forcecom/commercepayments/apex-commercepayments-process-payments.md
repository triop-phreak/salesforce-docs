---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d775e63eb67e756845048c596b920b16a8a9de6f88fe0ee414dd6e98295939a
title: Process Payments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/commercepayments/apex-commercepayments-process-payments.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-process-payments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 948831a7aa7aa6a87a00472bcbd4a5d4c34dc9a3334bee0b2a9bc0d242ac7c4e
products:
  - Salesforce Platform
---

# Process Payments

Process a payment in the payment gateway.

| Required Editions                   |
| ----------------------------------- |
| Available in: Salesforce Spring ’20 |

To access `commercepayments` API, you need the PaymentPlatform org permission.

1.  Get the payment capture request object from the [`PaymentGatewayContext Class`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PaymentGatewayContext.htm#apex_class_commerce_payments_PaymentGatewayContext).

    

    ```apex

    commercepayments.CaptureRequest = (commercepayments.CaptureRequest)gatewayContext.getPaymentRequest()

    ```

2.  Set the HTTP request object.

    

    ```apex
    HttpRequest req = new HttpRequest();
    req.setHeader('Content-Type', 'application/json');

    ```

3.  Read the parameters from the [`CaptureRequest`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_CaptureRequest.htm#apex_class_commerce_payments_CaptureRequest) object and prepare the HTTP request body.

4.  Make the HTTP call to the gateway using the [`PaymentsHttp Class`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PaymentsHttp.htm#apex_class_commerce_payments_PaymentsHttp).

    

    ```apex
    commercepayments.PaymentsHttp http = new commercepayments.PaymentsHttp();
    HttpResponse res = http.send(req);

    ```

5.  Parse the `httpResponse` and prepare the [`CaptureResponse`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_CaptureResponse.htm#apex_class_commerce_payments_CaptureResponse) object.

    

    ```apex
    commercepayments.CaptureResponse captureResponse = new commercepayments.CaptureResponse();
    captureResponse.setGatewayResultCode(“”); captureResponse.setGatewayResultCodeDescription(“”); captureResponse.setGatewayReferenceNumber(“”);
    captureResponse.setSalesforceResultCodeInfo(getSalesforceResultCodeInfo(commercepayments.SalesforceResultCode.SUCCESS.name()));
    captureResponse.setGatewayReferenceDetails(“”);
    captureResponse.setAmount(double.valueOf(100);

    ```

6.  Return the `captureResponse`.
