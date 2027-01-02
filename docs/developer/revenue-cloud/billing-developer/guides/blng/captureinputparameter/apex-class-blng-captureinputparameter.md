---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75e6f94dcb99004a9c5e860f3e417e86e372e0797bed61e6004149ef03e974b9
title: CaptureInputParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/captureinputparameter/apex-class-blng-captureinputparameter.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-captureinputparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 288250bbd0f58baa127234a9c3e2773db5c242124e8ea936c3a6d25e843063f1
products:
  - Salesforce Billing
---

# CaptureInputParameter Class

Receives the payment authorization record, payment capture amount, and an optional list of additional parameters from Salesforce Billing.

## Namespace

blng

## Example

In this example, t `CaptureInputParameter` receives the payment authorization record from Salesforce Billing, a payment capture amount of 4.23, and additional parameters. The parameters are stored in a list and sent to the `TransactionAPI` class, which performs the payment capture. The `CaptureOutputResult` class contains the result of the capture.


```apex
blng.CaptureInputParameter cip = new blng.CaptureInputParameter();
cip.setPaymentAuthorization((blng__PaymentAuthorization__c)myrecord);
cip.setAmount(4.23);
cip.setAdditionalParameters(additionalParams);
List<blng.CaptureInputParameter> lcip = new List<blng.CaptureInputParameter>();
lcip.add(cip);
List<blng.CaptureOutputResult> result = blng.TransactionAPI.captureTransaction(lcip);
system.debug(result[0]);
```

-   **[CaptureInputParameter Methods](#captureinputparameter-methods)**  


## CaptureInputParameter Methods

The following are methods for `CaptureInputParameter`.

-   **[setPaymentAuthorization(paymentAuthorization)](#setpaymentauthorizationpaymentauthorization)**  


    Sets the ID of the payment authorization.

-   **[getPaymentAuthorization()](#getpaymentauthorization)**  


    Returns the payment authorization record from Salesforce Billing.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the amount of the payment capture.

-   **[getAmount()](#getamount)**  


    Returns the amount of the payment capture to be performed.


### setPaymentAuthorization(paymentAuthorization)

Sets the ID of the payment authorization.

#### Signature

`global static void setPaymentAuthorization(blng__PaymentAuthorization__c paymentAuthorization)`



#### Parameters

**_paymentAuthorization_:** Type: `blng__PaymentAuthorization__c` The payment authorization record from Salesforce Billing.

#### Return Value

Type: void

### getPaymentAuthorization()

Returns the payment authorization record from Salesforce Billing.

#### Signature

`global static blng__PaymentAuthorization__c getPaymentAuthorization()`



#### Return Value

Type: blng__PaymentAuthorization__c

### setAmount(amount)

Sets the amount of the payment capture.

#### Signature

`global static void setAmount(Decimal amount)`



#### Parameters

**_amount_:** Type: Decimal The amount of the payment capture. Can be none, part, or all of the payment.

#### Return Value

Type: void

### getAmount()

Returns the amount of the payment capture to be performed.

#### Signature

`global static Decimal getAmount()`



#### Return Value

Type: Decimal

