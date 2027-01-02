---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5914db0e398c6e6ea504dea4bde7e7de2589f88355191eaf82d33911843d4d4
title: setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setpaymentmethodresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setpaymentmethodresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b5c759071793d2f75ef58be70dd6a463fdae901e493447eccf4c2d72e780e0
products:
  - Salesforce Platform
---

# `setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)`

Sets information from the gateway about the tokenized payment method.

## Signature

`global void setPaymentMethodTokenizationResponse(commercepayments.PaymentMethodTokenizationResponse paymentMethodTokenizationResponse)`



## Parameters

-   **_paymentMethodTokenizationResponse_**: [PaymentMethodTokenizationResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethodtokenizationresponse/apex-class-commercepayments-paymentmethodtokenizationresponse.md) Gateway response sent by payment gateway adapters for the payment method tokenization request.

## Return Value

Type: void

