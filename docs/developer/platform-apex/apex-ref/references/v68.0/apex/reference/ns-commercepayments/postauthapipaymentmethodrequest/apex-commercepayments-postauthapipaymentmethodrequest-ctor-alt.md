---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c12eac9484c66915ff618033153fb018c007e2e9dedba69842d3d97145ec9e8
title: PostAuthApiPaymentMethodRequest(AlternativePaymentMethodRequest)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthapipaymentmethodrequest/apex-commercepayments-postauthapipaymentmethodrequest-ctor-alt.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthapipaymentmethodrequest-ctor-alt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb8cffc63a1ec4951a2201d60b0583d481dc87da73a644370081bf2091fc3360
products:
  - Salesforce Platform
---

# `PostAuthApiPaymentMethodRequest(AlternativePaymentMethodRequest)`

Constructs a sample `alternativePaymentMethodRequest`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

## Signature

`global PostAuthApiPaymentMethodRequest(commercepayments.AlternativePaymentMethodRequestPaymentMethodRequest)`

## Parameters

-   **_alternativePaymentMethodRequest_**:

    Type: [commercepayments.AlternativePaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md)

    Contains information about the alternative payment method. Used to send information to a gateway adapter during a service call.


