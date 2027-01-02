---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a7dc2c2032ccf6baa0456d35cef6f684469848748f782e1f68d9349770a271b
title: PaymentGateways Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/paymentgateways/apex-interface-blng-paymentgateways.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-interface-blng-paymentgateways.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 093385eacee716a9aeb9b1dcb2cf32cc94d60baf9559d2c519aee4bdf55d2a37
products:
  - Salesforce Billing
---

# PaymentGateways Interface

Interface with common payment gateway operation across all gateways.

## Namespace

blng

## Usage

Test.

-   **[PaymentGateways Methods](#paymentgateways-methods)**  

-   **[PaymentGateways Example Implementation](#paymentgateways-example-implementation)**  


## PaymentGateways Methods

The following are methods for `PaymentGateways`.

-   **[processPayments(mapOfTransactionParameterById, paymentGatewayParameter)](#processpaymentsmapoftransactionparameterbyid-paymentgatewayparameter)**  


    Generates a token.


### processPayments(mapOfTransactionParameterById, paymentGatewayParameter)

Generates a token.

#### Signature

`global Map<String, TransactionResult> processPayments(Map<String, TransactionParameter> mapOfTransactionParameterById, PaymentGatewayParameter paymentGatewayParameter)`



#### Parameters

**_mapOfTransactionParameterById_:** Type: Map\<String, TransactionParameter>

**_paymentGatewayParameter_:** Type: PaymentGatewayParameter

#### Return Value

Type: Map\<String, TransactionResult>

## PaymentGateways Example Implementation

The [YourGatewayAPI](https://developer.salesforce.com/docs/revenue/billing-developer/apex-blng-yourgatewayapi.md) class implements the PaymentGateway, PaymentGateways, and PaymentGatewayStatus interfaces.

