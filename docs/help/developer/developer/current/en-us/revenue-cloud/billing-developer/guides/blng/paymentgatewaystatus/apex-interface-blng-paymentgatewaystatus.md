---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c29db243ece5a53e812ee42e650ba2a1d1d5d3df01dd96466eb6e672e5231015
title: PaymentGatewayStatus Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/paymentgatewaystatus/apex-interface-blng-paymentgatewaystatus.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-interface-blng-paymentgatewaystatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8597bfecd2e07ceb5e478db241444c3573d3a5bf40dd63ce3441cd6bf5359186
products:
  - Salesforce Billing
---

# PaymentGatewayStatus Interface

Interface to populate the TransactionResult value object from the gateway response.

## Namespace

blng

## Usage

This method takes in the transaction result object and defines its attributes.

-   **[PaymentGatewayStatus Methods](#paymentgatewaystatus-methods)**  

-   **[PaymentGatewayStatus Example Implementation](#paymentgatewaystatus-example-implementation)**  


## PaymentGatewayStatus Methods

The following are methods for `PaymentGatewayStatus`.

-   **[PopulateGatewayStatus(transactionResult)](#populategatewaystatustransactionresult)**  


    Populates the GatewayStatus enum on the TransactionResult, given return codes that are already set in the TransactionResults.


### PopulateGatewayStatus(transactionResult)

Populates the GatewayStatus enum on the TransactionResult, given return codes that are already set in the TransactionResults.

#### Signature

`global void PopulateGatewayStatus(TransactionResult transationResult)`



#### Parameters

**_transationResult_:** Type: TransactionResult

#### Return Value

Type: Void

## PaymentGatewayStatus Example Implementation

The [YourGatewayAPI](https://developer.salesforce.com/docs/revenue/billing-developer/apex-blng-yourgatewayapi.md) class implements the PaymentGateway, PaymentGateways, and PaymentGatewayStatus interfaces.

