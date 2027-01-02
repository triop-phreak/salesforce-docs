---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d00284a6a753be2c3b4b434b8ac3dfabdb5de28af93b27ce8ba4439cf1497d8
title: Salesforce Billing Payment Gateway Interfaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-interface-intro.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-interface-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f811025971bbe88d60f75ab0a847ba8a1e27facb12543133c1bb535da43d896
products:
  - Salesforce Billing
---

# Salesforce Billing Payment Gateway Interfaces

A payment gateway package requires three interfaces to communicate with Salesforce Billing. Each interface contains methods that the user-defined PaymentGatewayAPI class implements to process different types of transaction actions.

-   **[Creating a PaymentGateway Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-create-payment-gateway-interface.md)**  


    The PaymentGateway interface contains several basic transaction methods that the `PaymentGatewayAPI` class implements to handle gateway requests. The methods allow PaymentGatewayAPI to create a credit card token, process a payment charge, void a payment, authorize a payment, and refund a payment.

-   **[Creating a PaymentGateways Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-create-payment-gateways-interface.md)**  


    The `PaymentGateways` interface uses the `processPayments` method, which evaluates the payment transaction’s type to perform a payment action.

-   **[Creating a PaymentGatewayStatus Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-create-payment-gateway-status-interface.md)**  


    Salesforce Billing implements the PaymentGatewayStatus interface to populate the `TransactionResult`’s `GatewayStatus` enum with the value of the return code that the external gateway set in `transactionResult`.


