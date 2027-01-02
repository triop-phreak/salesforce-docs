---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa40e8908f6dc289b203d786e067b8397f851543d0c5602022f96bb53842f0b9
title: Use Cases for the CommercePayments Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/commercepayments/apex-commercepayments-use-cases.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9037a48dd01200d9e2566bee3ab2878c42504607d8070274412179383770bb31
products:
  - Salesforce Platform
---

# Use Cases for the CommercePayments Namespace

Review walkthroughs, use cases, and reference material for the `CommercePayments` platform.

To review `CommercePayments` class reference docs, go to [CommercePayments Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_commercepayments.htm).

- **[Payment Gateway Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-adapter-intro.md)**


    Payment gateway adapters represent the bridge between your payments platform in Salesforce and an external payment gateway.

- **[Payment Authorization Reversal Service](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-rev-service-intro.md)**


    An authorization reversal is a transaction that negates an authorization by releasing the hold on funds in a customer’s payment method.

- **[Tokenization Service](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-tokenization-service-intro.md)**


    The credit card tokenization process replaces sensitive customer information with a one-time algorithmically generated number, called a token, used during the payment transaction. Salesforce stores the token and then uses that token as a representation of the credit card used for transactions. The token lets you store information about the credit card without storing sensitive customer data, such as credit card numbers, in Salesforce.

- **[Alternative Payment Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-alt-payment-methods.md)**


    An alternative payment method allows customers to store and represent payment method information not represented by another pre-defined payment method such as `CardPaymentMethod` or `DigitalWallet`. Common examples of alternative payment methods include CashOnDeliver, Klarna, and Direct Debit. Alternative payment methods are available in API v51.0 and later.

- **[Process Payments](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-process-payments.md)**


    Process a payment in the payment gateway.

- **[Process Refund](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-process-refund.md)**


    Process a refund in the payment gateway.

- **[Idempotency Guidelines](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-idempotency-guidelines.md)**


    An idempotent payment gateway recognizes duplicate requests, submitted in error or maliciously, and processes them without charging twice. When your gateway supports idempotency, check for duplicates in your adapter before you send a callout.

- **[Sample Payment Gateway Implementation for CommercePayments](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-ref-github-repo.md)**


    We’ve created a GitHub repository containing code samples for a sample Payeezy payment gateway implementation with the CommercePayments namespace. Review the sample code if you need help with configuring your payment gateway implementation.
