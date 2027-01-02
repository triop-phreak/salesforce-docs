---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7b3274c6989b7f2c0aed788494dc72304de34734c5f4d7df05ed102c74cb38
title: Payment Gateway Adapters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/commercepayments/apex-commercepayments-adapter-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-adapter-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7112de39f89bf88839ccc11016906d60db8dbd1fc59af1febfce90b9d86da4c8
products:
  - Salesforce Platform
---

# Payment Gateway Adapters

Payment gateway adapters represent the bridge between your payments platform in Salesforce and an external payment gateway.

- **[Building a Synchronous Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-sync-adapter-concept.md)**


    In synchronous payment configurations, the Salesforce payment platform sends transaction information to the gateway, and then waits for a gateway response that contains the final transaction status. Salesforce creates a transaction only if the transaction is successful in the gateway.

- **[Set Up a Synchronous Payment Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-sync-adapter-setup.md)**


    For payments transactions, you can configure Salesforce to interface with a synchronous payment gateway adapter.

- **[Building an Asynchronous Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-async-adapter-concept.md)**


    In an asynchronous payments configuration, the payments platform first sends transaction information to the gateway. The gateway responds with an acknowledgment that it received the transaction, and then the platform creates a pending transaction. The gateway sends a notification, which contains the final transaction status. The platform then updates the transaction’s status accordingly.

- **[Set Up an Asynchronous Payment Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-async-adapter-setup.md)**


    For payments transactions, you can configure Salesforce to interface with an asynchronous payment gateway adapter.

- **[Builder Examples for Payment Gateway Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-builder-examples.md)**


    The final sections of a payment gateway adapter should define how the adapter creates requests and responses. The implementation of these classes can vary widely based on your gateway and platform requirements. We’ve provided several generics examples for review.
