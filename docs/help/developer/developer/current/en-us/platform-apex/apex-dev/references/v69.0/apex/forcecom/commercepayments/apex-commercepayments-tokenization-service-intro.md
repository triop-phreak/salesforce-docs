---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f64272261fcb93016bf0acfac78a4ccb5124434dfc8123b85cd6339e6077b57
title: Tokenization Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/commercepayments/apex-commercepayments-tokenization-service-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-tokenization-service-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d45cf09cc7b85ead4d42715b1e4417b1279997129c4b274d96712b77ad4c681
products:
  - Salesforce Platform
---

# Tokenization Service

The credit card tokenization process replaces sensitive customer information with a one-time algorithmically generated number, called a token, used during the payment transaction. Salesforce stores the token and then uses that token as a representation of the credit card used for transactions. The token lets you store information about the credit card without storing sensitive customer data, such as credit card numbers, in Salesforce.

- **[Tokenization Service Apex Class Implementation](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-tokenization-service-apex-imp.md)**


    Use the tokenization service to hide sensitive customer payment method data. The Tokenization service uses `PaymentMethodTokenizationRequest`, `PaymentMethodTokenizationResponse`, and `CardPaymentMethodRequest`. Implement these classes in your payment gateway adapter.

- **[Tokenization Service API](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-tokenization-service-api.md)**


    The credit card tokenization process replaces sensitive customer information with a one-time algorithmically generated number, called a token, to use during the payment transaction. Salesforce stores the token and then uses that token as a representation of the credit card used for transactions. The token stores information about the credit card without storing sensitive customer data such as credit card numbers. To add tokenization capabilities to your payment services, implement our Tokenization API.
