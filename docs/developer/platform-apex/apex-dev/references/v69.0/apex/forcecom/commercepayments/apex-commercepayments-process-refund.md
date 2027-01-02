---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e09dc9cf444d4b01f774146f1bb702a8bdbbb84e86aeda406e0df24bdb72ef5d
title: Process Refund
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/commercepayments/apex-commercepayments-process-refund.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-process-refund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4646941eeadb1986e3dc43b51d290fcf0b3419632829460687c2823c039e7f79
products:
  - Salesforce Platform
---

# Process Refund

Process a refund in the payment gateway.

| Required Editions                             |
| --------------------------------------------- |
| Available in: Salesforce Spring ’20 and later |
| Available in: API 48.0 and later              |

To access the `commercepayments` API, you need the PaymentPlatform org permission.

1.  Get the referenced refund request object from the [`PaymentGatewayContext Class`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PaymentGatewayContext.htm#apex_class_commerce_payments_PaymentGatewayContext).

    

    ```apex
    commercepayments.ReferencedRefundRequest = (commercepayments.ReferencedRefundRequest)gatewayContext.getPaymentRequest();
    ```

2.  Set the HTTP request object.

    

    ```apex
    HttpRequest req = new HttpRequest();
    req.setHeader('Content-Type', 'application/json');

    ```

3.  Read the parameters from the `ReferencedRefundRequest object` and prepare the HTTP request body.

4.  Make the HTTP call to the gateway using the[`PaymentsHttp Class`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PaymentsHttp.htm#apex_class_commerce_payments_PaymentsHttp).

    

    ```apex
    commercepayments.PaymentsHttp http = new commercepayments.PaymentsHttp();
    HttpResponse res = http.send(req);

    ```

5.  Parse the `httpResponse` and prepare the [`ReferencedRefundResponse`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_ReferencedRefundResponse.htm#apex_class_commerce_payments_ReferencedRefundResponse) object.

    

    ```apex
    commercepayments.ReferencedRefundResponse referencedRefundResponse = new commercepayments.ReferencedRefundResponse();
    referencedRefundResponse.setGatewayResultCode(“”);
    referencedRefundResponse.setGatewayResultCodeDescription(“”);
    referencedRefundResponse.setGatewayReferenceNumber(“”);
    referencedRefundResponse.setSalesforceResultCodeInfo(getSalesforceResultCodeInfo(commercepayments.SalesforceResultCode.SUCCESS.name()));
    referencedRefundResponse.setGatewayReferenceDetails(“”);
    referencedRefundResponse.setAmount(double.valueOf(100);

    ```

6.  Return the `referencedRefundResponse`.
