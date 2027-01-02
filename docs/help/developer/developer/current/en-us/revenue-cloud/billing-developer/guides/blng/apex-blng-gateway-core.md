---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fc0e8f84632e1aa0e76d0d0433d88bcce9a4f2ee0e7939d73dcaa1929531008
title: Payment Gateway Core Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-gateway-core.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-gateway-core.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ead640463a75b6e509d51f8ced928e378e8ebc04a75aa19cab0926bd5b51202
products:
  - Salesforce Billing
---

# Payment Gateway Core Classes

Your payment gateway references these classes to receive transaction information from Salesforce Billing. They can't be modified.

The following are the `blng` namespace classes required for payment gateway integration.

-   **[InputParameter Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/inputparameter/apex-class-blng-inputparameter.md#inputparameter-class)**  


    Captures and retrieves additional parameters to be sent during the capture payment transaction.

-   **[OutputResult Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/outputresult/apex-class-blng-outputresult.md#outputresult-class)**  


    Stores and shows the results of the capture payment request made to the payment gateway.

-   **[PaymentGateway Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/paymentgateway/apex-interface-blng-paymentgateway.md#paymentgateway-interface)**  


    Interface for standard payment transaction operations such as voids and refunds.

-   **[PaymentGateways Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/paymentgateways/apex-interface-blng-paymentgateways.md#paymentgateways-interface)**  


    Interface with common payment gateway operation across all gateways.

-   **[PaymentGatewayParameter Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/paymentgatewayparameter/apex-class-blng-paymentgatewayparameter.md#paymentgatewayparameter-class)**  


    Global parameter class for the payment gateway.

-   **[PaymentGatewayStatus Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/paymentgatewaystatus/apex-interface-blng-paymentgatewaystatus.md#paymentgatewaystatus-interface)**  


    Interface to populate the TransactionResult value object from the gateway response.

-   **[TransactionAPI Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/transactionapi/apex-class-blng-transactionapi.md#transactionapi-class)**  


    The TransactionAPI class includes global methods for several payment features.

-   **[TransactionParameter Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/transactionparameter/apex-class-blng-transactionparameter.md#transactionparameter-class)**  


    Acts as a container to store calculation-specific information.

-   **[TransactionResult Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/transactionresult/apex-class-blng-transactionresult.md#transactionresult-class)**  


    Holds the result of the transaction.

-   **[TransactionResult.GatewayStatusType Enum](https://developer.salesforce.com/docs/revenue/billing-developer/guide/transactionresult.gatewaystatustype/apex-enum-blng-transactionresult.gatewaystatustype.md)**  


    An enum defining the appropriate gateway status values returned by the payment gateway.


