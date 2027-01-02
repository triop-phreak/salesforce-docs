---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c10d99badd0574b5bd86ac9b056eebfc9566ef87766a5e2b6aea93cca08f9c2
title: AlternativePaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/alternativepaymentmethodrequest/apex-class-commercepayments-alternativepaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-alternativepaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c3d7f2ba7fa0fdf05a4f8ab0e3791614d932c326f02d93822311aed87c2633d
products:
  - Salesforce Platform
---

# AlternativePaymentMethodRequest Class

The class contains information about the alternative payment method that are required for a gateway to process the request.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Example


```apex

commercepayments.PostAuthApiPaymentMethodRequest apiPaymentMethod =(commercepayments.PostAuthApiPaymentMethodRequest) postAuthRequest.paymentMethod;
commercepayments.AlternativePaymentMethodRequest alternativePaymentMethod= (commercepayments.AlternativePaymentMethodRequest) apiPaymentMethod.alternativePaymentMethod;
String gatewayToken = (String)alternativePaymentMethod.gatewayToken;
String gatewayTokenDetails = (String)alternativePaymentMethod.gatewayTokenDetails;
String name = (String)alternativePaymentMethod.name;
String accountId = (String)alternativePaymentMethod.accountId;
String email = (String)alternativePaymentMethod.email;
```

-   **[AlternativePaymentMethodRequest Constructors](#alternativepaymentmethodrequest-constructors)**  

-   **[AlternativePaymentMethodRequest Properties](#alternativepaymentmethodrequest-properties)**  

-   **[AlternativePaymentMethodRequest Methods](#alternativepaymentmethodrequest-methods)**  


## AlternativePaymentMethodRequest Constructors

The following are constructors for `AlternativePaymentMethodRequest`.

-   **[AlternativePaymentMethodRequest(gatewayToken)](#alternativepaymentmethodrequestgatewaytoken)**  


    Creates a new instance of the `CommercePayments.AlternativePaymentMethodRequest` class.


### `AlternativePaymentMethodRequest(gatewayToken)`

Creates a new instance of the `CommercePayments.AlternativePaymentMethodRequest` class.

#### Signature

`public AlternativePaymentMethodRequest(String gatewayToken)`



#### Parameters

-   **_gatewayToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A unique, alphanumeric ID, called a token, that a payment gateway generates when it first processes a payment. The token replaces the actual payment data so that the data is kept secure. This token is stored as encrypted text, and can be used for recurring payments.


## AlternativePaymentMethodRequest Properties

The following are properties for `AlternativePaymentMethodRequest`.

-   **[accountId](#accountid)**  


    Salesforce account ID to which this payment method is linked.

-   **[email](#email)**  


    Email address of the card holder.

-   **[gatewayToken](#gatewaytoken)**  


    A unique, alphanumeric ID, that a payment gateway generates when it first processes a payment.

-   **[gatewayTokenDetails](#gatewaytokendetails)**  


    Information about the gateway token.

-   **[name](#name)**  


    Name that you assign to the PaymentMethod object.


### `accountId`

Salesforce account ID to which this payment method is linked.

#### Signature

`public String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `email`

Email address of the card holder.

#### Signature

`public String email {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `gatewayToken`

A unique, alphanumeric ID, that a payment gateway generates when it first processes a payment.

The token replaces the actual payment data so that the data is kept secure. This token is stored as encrypted text, and can be used for recurring payments.

#### Signature

`public String gatewayToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `gatewayTokenDetails`

Information about the gateway token.

#### Signature

`public String gatewayTokenDetails {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `name`

Name that you assign to the PaymentMethod object.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## AlternativePaymentMethodRequest Methods

The following are methods for `AlternativePaymentMethodRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `AlternativePaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `AlternativePaymentMethodRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### `equals(obj)`

Maintains the integrity of lists of type `AlternativePaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type: Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `AlternativePaymentMethodRequest` by determining the uniqueness of the external object records in a list.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a date to a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

