---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c3d7b49b2c64928dc307047c1b5c0f8f940392f08412a6904e1891b0f75d603
title: PostAuthApiPaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/postauthapipaymentmethodrequest/apex-class-commercepayments-postauthapipaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-postauthapipaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58992f21d177176fbfa0e8bd067be4cb240e62326552da72fa9b19fc6c09580e
products:
  - Salesforce Platform
---

# PostAuthApiPaymentMethodRequest Class

Sends information about a payment method to a gateway adapter during a postauthorization service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Contains information about the payment method that is used for a postauthorization request. It contains all available payment methods as fields, but populates only one field for each request. The gateway adapter uses this class when constructing a postauthorization request. An object of this class is available through the `paymentMethod` field on the [`PostAuthorizationRequest Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/authorizationrequest/apex-class-commercepayments-authorizationrequest.md) object.

-   **[PostAuthApiPaymentMethodRequest Constructors](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthapipaymentmethodrequest/apex-commercepayments-postauthapipaymentmethodrequest-constructors.md)**  


    Lists the constructors for the PostAuthApiPaymentMethodRequest.

-   **[PostAuthApiPaymentMethodRequest Properties](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthapipaymentmethodrequest/apex-commercepayments-postauthapipaymentmethodrequest-properties.md)**  


    Lists the properties for PostAuthApiPaymentMethodRequest.


