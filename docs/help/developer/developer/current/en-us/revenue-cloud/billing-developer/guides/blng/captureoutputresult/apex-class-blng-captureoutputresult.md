---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc2ad024e7e98e793fb385c853165723e91011faae6555c53f9b7bbb373b4763
title: CaptureOutputResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/captureoutputresult/apex-class-blng-captureoutputresult.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-captureoutputresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68c09c841f465d12f1f24b7edd27e7287ee994852e7075f17f22d7db148946d2
products:
  - Salesforce Billing
---

# CaptureOutputResult Class

Stores the results of the payment capture request.

## Namespace

blng

## Example


## Example

**Request**

In this example, `CaptureInputParameter` receives the payment authorization record from Salesforce Billing, a payment capture amount of 4.23, and additional parameters. The parameters are stored in a list and sent to `TransactionAPI` , which performs the payment capture. `CaptureOutputResult` contains information about the capture.


```apex
String authId = 'a1wxxxxxxxxxxxxxxx';
Map<String, Schema.SObjectField> fieldMap = blng__PaymentAuthorization__c.sObjectType.getDescribe().fields.getMap();
Set<String> fieldNames = fieldMap.keySet();
SObject myrecord = Database.query('select ' + String.join((Iterable<String>)fieldNames, ',') + ' from blng__PaymentAuthorization__c Where Id = \''+authId+'\'');
Map<String,String> additionalParams = new Map<String,String>();
additionalParams.put('merchantReferenceCode','demoCapture');

blng.CaptureInputParameter cip = new blng.CaptureInputParameter();
cip.setPaymentAuthorization((blng__PaymentAuthorization__c)myrecord);
cip.setAmount(4.23);
cip.setAdditionalParameters(additionalParams);
List<blng.CaptureInputParameter> lcip = new List<blng.CaptureInputParameter>();
lcip.add(cip);
List<blng.CaptureOutputResult> result = blng.TransactionAPI.captureTransaction(lcip);
system.debug(result[0]);
```

**Success Response:** Following a successful payment capture, `CaptureOutputResult` returns a success response with the IDs of the payment transaction and payment created in Salesforce Billing.


```apex
[CaptureOutputResult.errorMessage=null, CaptureOutputResult.isSuccess=true, 
paymentId=a25xxxxxxxxxxxxxxx, paymentTransactionId=a24xxxxxxxxxxxxxxx]
```

**Failure Response:** Following a failed payment capture, `CaptureOutputResult` returns a failure response with an error message and the ID of the payment transaction created in Salesforce Billing. The payment transaction contains information about the failed gateway communication.


```apex
[CaptureOutputResult.errorMessage=Invalid data. c:authRequestID, 
CaptureOutputResult.isSuccess=false, paymentId=null, paymentTransactionId=a24xxxxxxxxxxxxxxx]
```

-   **[CaptureOutputResult Methods](#captureoutputresult-methods)**  


## CaptureOutputResult Methods

The following are methods for `CaptureOutputResult`.

-   **[setPaymentId(paymentId)](#setpaymentidpaymentid)**  


    Sets the ID of the Salesforce Billing payment record created after a successful capture transaction.

-   **[getPaymentId()](#getpaymentid)**  


    Returns the ID of the Salesforce Billing payment record that was created after a successful capture transaction.

-   **[setPaymentTransactionId(paymentTransactionId)](#setpaymenttransactionidpaymenttransactionid)**  


    Sets the ID of the Salesforce Billing payment transaction record that was created after a successful capture transaction.

-   **[getPaymentTransactionId()](#getpaymenttransactionid)**  


    Returns the ID of the Salesforce Billing payment transaction record created after a successful capture transaction.


### setPaymentId(paymentId)

Sets the ID of the Salesforce Billing payment record created after a successful capture transaction.

#### Signature

`global static void setPaymentId(Id paymentId)`



#### Parameters

**_paymentId_:** Type: Id ID of the payment record created in Salesforce Billing. The payment record stores information about the payment.

#### Return Value

Type: void

### getPaymentId()

Returns the ID of the Salesforce Billing payment record that was created after a successful capture transaction.

#### Signature

`global static Id getPaymentId()`



#### Return Value

Type: Id

### setPaymentTransactionId(paymentTransactionId)

Sets the ID of the Salesforce Billing payment transaction record that was created after a successful capture transaction.

#### Signature

`public static void setPaymentTransactionId(Id paymentTransactionId)`



#### Parameters

**_paymentTransactionId_:** Type: Id ID of the payment transaction record created in Salesforce Billing. This record stores the results of the communication with the payment gateway.

#### Return Value

Type: void

### getPaymentTransactionId()

Returns the ID of the Salesforce Billing payment transaction record created after a successful capture transaction.

#### Signature

`global static Id getPaymentTransactionId()`



#### Return Value

Type: Id

