---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0814c3b080f18e9dc32d6c38b0c56cabe194e3b28454b8e2f4670260d4456f5
title: Creating a PaymentGateway Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-create-payment-gateway-interface.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-create-payment-gateway-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ab2bcdcfcecfafdb8440c90b58a92ce5410bfb32fa5fe0acc86d04d09d431a0
products:
  - Salesforce Billing
---

# Creating a PaymentGateway Interface

The PaymentGateway interface contains several basic transaction methods that the `PaymentGatewayAPI` class implements to handle gateway requests. The methods allow PaymentGatewayAPI to create a credit card token, process a payment charge, void a payment, authorize a payment, and refund a payment.

## Create a credit card token

`Map<String, TransactionResult> generateToken(Map<String, TransactionParameter> mapOfTransactionParameterById,PaymentGatewayParameter paymentGatewayParameter);`

## Process a payment charge

`Map<String, TransactionResult> chargeTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById,PaymentGatewayParameter paymentGatewayParameter);`

## Void a payment

`Map<String, TransactionResult> voidTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById,PaymentGatewayParameter paymentGatewayParameter);`

## Authorize a payment

`Map<String, TransactionResult> authorizeTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById,PaymentGatewayParameter paymentGatewayParameter);`

## Refund a payment

`Map<String, TransactionResult> refundTransaction(Map<String, TransactionParameter> mapOfTransactionParameterById,PaymentGatewayParameter paymentGatewayParameter);`

So, if you want your gateway package to process a `chargeTransaction` sent from Salesforce Billing, the package must implement `chargeTransaction` within a `PaymentGatewayAPI` class. Let’s see how this configuration looks in a sample CyberSource implementation.


## Example


```apex
global class CyberSourceAPI implements blng.PaymentGateWay
{
    global static Map<String, blng.TransactionResult> generateToken(Map<String, blng.TransactionParameter> mapOfTransactionParameterById) 
    {
        return service().generateToken(mapOfTransactionParameterById);
    }

    global static Map<String, blng.TransactionResult> authorizeTransaction(Map<String, blng.TransactionParameter> mapOfTransactionParameterById) 
    {
        return service().authorizeTransaction(mapOfTransactionParameterById);
    }
     
    global static Map<String, blng.TransactionResult> chargeTransaction(Map<String, blng.TransactionParameter> mapOfTransactionParameterById) 
    {
        return service().chargeTransaction(mapOfTransactionParameterById);
    }
  
    global static Map<String, blng.TransactionResult> voidTransaction(Map<String, blng.TransactionParameter> mapOfTransactionParameterById) 
    {
        return service().voidTransaction(mapOfTransactionParameterById);
    }

    global static Map<String, blng.TransactionResult> refundTransaction(Map<String, blng.TransactionParameter> mapOfTransactionParameterById) 
    {
        return service().refundTransaction(mapOfTransactionParameterById);
    }
}
```

