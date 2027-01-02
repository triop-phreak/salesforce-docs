---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d356020fcc1ef708c32bf1a96b9d3f64222a4385e469ae7c1dbdb8a42cfaa88a
title: SaleApiPaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/saleapipaymentmethodrequest/apex-class-commercepayments-saleapipaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-saleapipaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6fcccf731134fb039cadd694dd8dafa77893c6ead4ccee3cc540a70e587e010
products:
  - Salesforce Platform
---

# SaleApiPaymentMethodRequest Class

Sends data related to a card payment method to a gateway adapter during a sale service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class holds information about a payment method that was used for a Sale request. `SaleApiPaymentMethodRequest` contains all the possible payment methods as fields, but only one value is populated for a given request. Gateway adapters use this class when constructing a sale request. The object of this class is obtained through the `paymentMethod` field on the `SaleRequest` object.


## Example

This code sample retrieves the `SaleApiPaymentMethodRequest` object from the `SaleRequest` class.


```apex
commercepayments.SaleApiPaymentMethodRequest paymentMethod = saleRequest.paymentMethod;
```

-   **[SaleApiPaymentMethodRequest Constructors](#saleapipaymentmethodrequest-constructors)**  

-   **[SaleApiPaymentMethodRequest Properties](#saleapipaymentmethodrequest-properties)**  

-   **[SaleApiPaymentMethodRequest Methods](#saleapipaymentmethodrequest-methods)**  


## SaleApiPaymentMethodRequest Constructors

The following are constructors for `SaleApiPaymentMethodRequest`.

-   **[SaleApiPaymentMethodRequest(cardPaymentMethodRequest)](#saleapipaymentmethodrequestcardpaymentmethodrequest)**  


    Sends data related to a card payment method to a gateway adapter during a sale service call.

-   **[SaleApiPaymentMethodRequest()](#saleapipaymentmethodrequest)**  


    Constructor for building a sale payment method request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### SaleApiPaymentMethodRequest(cardPaymentMethodRequest)

Sends data related to a card payment method to a gateway adapter during a sale service call.

#### Signature

`global SaleApiPaymentMethodRequest(commercepayments.CardPaymentMethodRequest cardPaymentMethodRequest)`



#### Parameters

-   **_cardPaymentMethodRequest_**: Type: [CardPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class)

### SaleApiPaymentMethodRequest()

Constructor for building a sale payment method request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global SaleApiPaymentMethodRequest()`



## SaleApiPaymentMethodRequest Properties

The following are properties for `SaleApiPaymentMethodRequest`.

-   **[cardPaymentMethod](#cardpaymentmethod)**  


    Contains details of the card used in a payment method.

-   **[standardEntryClassCode](#standardentryclasscode)**  


    Contains details of the standard entry class code used in a payment method.


### cardPaymentMethod

Contains details of the card used in a payment method.

#### Signature

`global commercepayments.CardPaymentMethodRequest cardPaymentMethod {get; set;}`



#### Property Value

Type: [CardPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class)

### `standardEntryClassCode`

Contains details of the standard entry class code used in a payment method.

#### Signature

`public commercepayments.StandardEntryClassCode standardEntryClassCode {get; set;}`



#### Property Value

Type: commercepayments.[StandardEntryClassCode](https://developer.salesforce.com/docs/platform/apex-ref/references/standardentryclasscode/apex-enum-commercepayments-standardentryclasscode.md)

## SaleApiPaymentMethodRequest Methods

The following are methods for `SaleApiPaymentMethodRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `SaleApiPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `SaleApiPaymentMethodRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `SaleApiPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**: Type: Object

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `SaleApiPaymentMethodRequest` by determining the uniqueness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### toString()

Converts a date to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

