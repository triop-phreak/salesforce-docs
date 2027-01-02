---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21bed30537caebd9656d8e4311f74098a840d9b944c4906af37370630d000a03
title: PaymentGateway Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/paymentgateway/apex-interface-blng-paymentgateway.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-interface-blng-paymentgateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e592eac0caa5f8831a88d873ecdd917bd9e0b9100397b14860580034ae889af9
products:
  - Salesforce Billing
---

# PaymentGateway Interface

Interface for standard payment transaction operations such as voids and refunds.

## Namespace

blng

## Usage

A gateway implementor uses logic such as `paymentGatewayParameter.getTransactionType() == "generateToken"` and calls underlying payment transaction functions. Similar logic applies for voids, refunds, and other actions.

-   **[PaymentGateway Methods](#paymentgateway-methods)**  

-   **[PaymentGateway Example Implementation](#paymentgateway-example-implementation)**  


## PaymentGateway Methods

The following are methods for `PaymentGateway`.

-   **[generateToken(mapOfTransactionParameterById)](#generatetokenmapoftransactionparameterbyid)**  


    Generates a token for a payment method.

-   **[chargeTransaction(mapOfTransactionParameterById)](#chargetransactionmapoftransactionparameterbyid)**  


    Authorize and capture a credit card payment and ACH payment.

-   **[voidTransaction(mapOfTransactionParameterById)](#voidtransactionmapoftransactionparameterbyid)**  


    The Void transaction type can cancel either an original transaction or a transaction that hasn't been settled.

-   **[authorizeTransaction(mapOfTransactionParameterById)](#authorizetransactionmapoftransactionparameterbyid)**  


    Authorizes a credit card payment. To perform a charge transaction, the user must follow the authorization with a capture transaction.

-   **[refundTransaction(mapOfTransactionParameterById)](#refundtransactionmapoftransactionparameterbyid)**  


    Refund a customer for a transaction that wsa successfully settled through the payment gateway.


### generateToken(mapOfTransactionParameterById)

Generates a token for a payment method.

#### Signature

`global Map<String, TransactionResult> generateToken(Map<String, TransactionParameter> mapOfTransactionParameterById)`



#### Parameters

**_mapOfTransactionParameterById_:** Type: Map\<String, TransactionParameter> Map of parameter is based on the payment gateway.

#### Return Value

Type: Map\<String, TransactionResult>

List of Transaction Results : List\<TransactionResult>

### chargeTransaction(mapOfTransactionParameterById)

Authorize and capture a credit card payment and ACH payment.

#### Signature

`global Map<String, TransactionResult> chargeTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById)`



#### Parameters

**_mapOfTransactionParameterById_:** Type: Map\<String, TransactionParameter> Map of parameter is based on the payment gateway.

#### Return Value

Type: Map\<String, TransactionResult>

List of Transaction Results : List\<TransactionResult>

### voidTransaction(mapOfTransactionParameterById)

The Void transaction type can cancel either an original transaction or a transaction that hasn't been settled.

#### Signature

`global Map<String, TransactionResult> voidTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById)`



#### Parameters

**_mapOfTransactionParameterById_:** Type: Map\<String, TransactionParameter> Parameter map is based on the payment gateway.

#### Return Value

Type: Map\<String, TransactionResult>

List of Transaction Results : List\<TransactionResult>

### authorizeTransaction(mapOfTransactionParameterById)

Authorizes a credit card payment. To perform a charge transaction, the user must follow the authorization with a capture transaction.

#### Signature

`global Map<String, TransactionResult> authorizeTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById)`



#### Parameters

**_mapOfTransactionParameterById_:** Type: Map\<String, TransactionParameter> Map of parameter is based on the payment gateway.

#### Return Value

Type: Map\<String, TransactionResult>

List of Transaction Results : List\<TransactionResult>

### refundTransaction(mapOfTransactionParameterById)

Refund a customer for a transaction that wsa successfully settled through the payment gateway.

#### Signature

`public Map<String, TransactionResult> refundTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById)`



#### Parameters

**_mapOfTransactionParameterById_:** Type: Map\<String, TransactionParameter> Map of parameter is based on the payment gateway.

#### Return Value

Type: Map\<String, TransactionResult>

List of Transaction Results : List\<TransactionResult>

## PaymentGateway Example Implementation

The [YourGatewayAPI](https://developer.salesforce.com/docs/revenue/billing-developer/apex-blng-yourgatewayapi.md) class implements the PaymentGateway, PaymentGateways, and PaymentGatewayStatus interfaces.

