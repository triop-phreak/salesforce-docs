---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37866a11468f2e8d6c1725059a36cdeecb535d109cd5c18f1e086ccb721c3da9
title: PostAuthApiPaymentMethodRequest(cardPaymentMethodRequest)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/postauthapipaymentmethodrequest/apex-commercepayments-postauthapipaymentmethodrequest-ctor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthapipaymentmethodrequest-ctor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fce077bd2bb173b8ba1ff7cc41bad3de39c947a51389039b3ab94424dd9e2ba0
products:
  - Salesforce Platform
---

# `PostAuthApiPaymentMethodRequest(cardPaymentMethodRequest)`

Constructs a sample `cardPaymentMethodRequest`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

## Signature

`global PostAuthApiPaymentMethodRequest(commercepayments.CardPaymentMethodRequest cardPaymentMethodRequest)`



## Parameters

-   **_cardPaymentMethodRequest_**:

    Type: [commercepayments.CardPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md)

    Contains information about the card payment method. Used to send information to a gateway adapter during a service call.


