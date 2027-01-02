---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ad0c452e916a2abd31e2206b2aac7f076602734a7f17dbd1a3b40c60fd85f34
title: GatewayResponse Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/gatewayresponse/apex-interface-commercepayments-gatewayresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-commercepayments-gatewayresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e035ebc149f4b3587132fa0ee26dad6552717d72f526c0d02938385cca43168
products:
  - Salesforce Platform
---

# GatewayResponse Interface

Generic payment gateway response interface. This class extends the [`CaptureResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/captureresponse/apex-class-commercepayments-captureresponse.md#captureresponse-class), [`AbstractTransactionResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/abstracttransactionresponse/apex-class-commercepayments-abstracttransactionresponse.md#abstracttransactionresponse-class), and [`AbstractResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/abstractresponse/apex-class-commercepayments-abstractresponse.md#abstractresponse-class) classes and inherits all their properties. It has no unique methods or parameters.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

-   **[GatewayResponse Example Implementation](#gatewayresponse-example-implementation)**  


## GatewayResponse Example Implementation

This is an example implementation of the `commercepayments.GatewayResponse` interface.


```apex
/**
     * Abstract function to build gateway response for a Transaction
     * The input is the response from gateway
     * It creates and returns GatewayResponse from the HttpResponse
     */
    public abstract commercepayments.GatewayResponse buildResponse(HttpResponse response);

    /**
     * Function to process transaction requests
     * Steps involved are:
     * 1. Build HttpRequest with the input Request from gateway context
     * 2. Send request and get the response from gateway
     * 3. Parse the response from gateway and return GatewayResponse
     */
    public commercepayments.GatewayResponse execute(){
                HttpRequest req;
        try{
            //Building a new request
            req = buildRequest();
        } catch(PayeezeValidationException e) {
            return getValidationExceptionError(e);
        }
        commercepayments.PaymentsHttp http = new commercepayments.PaymentsHttp();
        HttpResponse res = null;
        try{
            //Sending the request
            res = http.send(req);
        } catch(CalloutException ce) {
            return getCalloutExceptionError(ce);
        }
        try{
            //Parsing the response from gateway
            return buildResponse(res);
        } catch(Exception e) {
            return getParseExceptionError(e);
        }
    }
```

For additional context, review the complete [Sample Gateway Adapter](https://github.com/forcedotcom/Core-Payments-Reference-Gateway-Integration-Adapters/blob/master/PayeezyGatewayAdapter/classes/AbstractTransactionService.apex) in the [CommercePayments Gateway Reference Implementation](https://github.com/forcedotcom/Core-Payments-Reference-Gateway-Integration-Adapters).

