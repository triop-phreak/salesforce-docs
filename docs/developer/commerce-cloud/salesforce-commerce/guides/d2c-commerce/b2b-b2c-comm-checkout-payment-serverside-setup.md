---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24ea38029be51e4fd4c2b1065853e35b1fada54e326eeb2224302347c890ab08
title: Set Up Server-Side Payment Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-checkout-payment-serverside-setup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-payment-serverside-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e2d710f716ae62696a574f8b10bf23c06f480f05749766e0152ca2397bc84bb
products:
  - B2B Commerce
---
# Set Up Server-Side Payment Processing

A server-side payment processing integration requires a server-to-server integration between your Salesforce store and the payment provider. This implies using the payment component(s) shipped with your B2C or D2C Commerce app. In this model you either author, or obtain from the App Exchange, an Apex payment gateway adapter that handles the server-side payment transaction processing between the Salesforce platform and the payment gateway.

Create your store and configure checkout before you set up your payment system.

**note:** For exposure to security threats, implementing custom payment components with a server-side integration is not recommended.

The paved path for server-side integration in commerce checkout is a tokenization-to-authorization flow that currently supports only CardPaymentMethods and single use tokenization with no support for saved payment methods. From a checkout standpoint the [PaymentRequestTypes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_commercepayments_RequestType.htm) to implement are Tokenize and Authorize. Of course you’ll need to implement the other request types to handle downstream operations in your order management system such as capture and referencedrefund. When integrating payments with a server to payment gateway server pattern, use our out-of-the-box payment components: Payment and Dual Payment (available in B2B stores only). Otherwise you are on an unpaved path.

The diagram illustrates a typical server-side integration. The Checkout UI component triggers the Commerce Checkout Payment APIs, which call the [Commerce Payment Connect APIs](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm). The Apex Payment Adapter posts request types to the gateway. Those request types are what you implement when you create the Apex Adapter

![Diagram of Server-side payment flow.](https://developer.salesforce.com/media/d2c-commerce/serverside_payment_flow.png)

To implement server-side payment processing, see [Payment Gateway Adapters](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_commercepayments_adapter_intro.htm) and then connect your payment gateway to your checkout using the integrated store service as described in [Connect a Payment Service to Store Checkout](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-connect-gateway.md).
