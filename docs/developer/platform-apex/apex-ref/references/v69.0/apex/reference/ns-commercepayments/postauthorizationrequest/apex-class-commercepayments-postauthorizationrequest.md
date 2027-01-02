---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83b776002b276bd8e4bdf5dfedee8211668b28d237c135bdeced6a7b2f4ffcd6
title: PostAuthorizationRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/postauthorizationrequest/apex-class-commercepayments-postauthorizationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-postauthorizationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20b726432ced9b6a7f3685b8d8dce4c35888686bf5ecdd349552e0d61745adb9
products:
  - Salesforce Platform
---

# PostAuthorizationRequest Class

Sends information about a postauthorization request to a gateway adapter during a service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class extends [`BaseRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/baserequest/apex-class-commercepayments-baserequest.md) and contains information about a transaction postauthorization request. The gateway adapter reads fields from this class to validate the client-side transaction with the payment gateway. An object of this class is available by calling `getPaymentRequest()` in the [`PaymentGatewayContext Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewaycontext/apex-class-commercepayments-paymentgatewaycontext.md)).


```apex
 ((commercepayments.PostAuthorizationRequest)gatewayContext.getPaymentRequest());
```

-   **[PostAuthorizationRequest Constructors](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationrequest/apex-commercepayments-postauthorizationrequest-constructors.md)**  


    Lists the constructors for postauthorization requests.

-   **[PostAuthorizationRequest Properties](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationrequest/apex-commercepayments-postauthorizationrequest-properties.md)**  


    Lists properties for a postauthorizaiton request.


