---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89af9655fbef358f01794abe46383b7849a2d061f091e81dcef0b4152a1950c6
title: setAlternativePaymentMethodResponse(AlternativePaymentMethodResponsealternativePaymentMethod)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setaltpaymentmethodresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setaltpaymentmethodresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5104d9519cedf203f1f97c2f02a5a7ad0e42d94848976f24f1d7aa94e5513cc7
products:
  - Salesforce Platform
---

# `setAlternativePaymentMethodResponse(AlternativePaymentMethodResponsealternativePaymentMethod)`

Sets details from the gateway about the authorized alternative payment method.

## Signature

`global void setAlternativePaymentMethodResponse(commercepayments.AlternativePaymentMethodResponse paymentMethodResponse)`

## Parameters

-   **_alternativePaymentMethodResponse_**: Gateway response sent by payment gateway adapter for the alternative payment method request.

## Return Value

Type: void

