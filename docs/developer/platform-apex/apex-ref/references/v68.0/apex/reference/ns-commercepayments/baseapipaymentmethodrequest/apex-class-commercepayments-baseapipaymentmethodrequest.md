---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75dbf0cfe9049dafbd248c90b425f34357bfa37e8dd882b04a38e0b000030468
title: BaseApiPaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/baseapipaymentmethodrequest/apex-class-commercepayments-baseapipaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-baseapipaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 928dc00b6649cca9f896e338713bc7790372099eb8064acfada76cdd8c71e0fa
products:
  - Salesforce Platform
---

# BaseApiPaymentMethodRequest Class

Abstract class used to send information about a payment method to a gateway adapter during a service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

`BaseApiPaymentMethodRequest` is the base class for [`SaleApiPaymentMethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/saleapipaymentmethodrequest/apex-class-commercepayments-saleapipaymentmethodrequest.md#saleapipaymentmethodrequest-class) and [`AuthApiPaymentMethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/authapipaymentmethodrequest/apex-class-commercepayments-authapipaymentmethodrequest.md#authapipaymentmethodrequest-class).

-   **[BaseApiPaymentMethodRequest Constructors](#baseapipaymentmethodrequest-constructors)**  

-   **[BaseApiPaymentMethodRequest Properties](#baseapipaymentmethodrequest-properties)**  

-   **[BaseApiPaymentMethodRequest Methods](#baseapipaymentmethodrequest-methods)**  


## BaseApiPaymentMethodRequest Constructors

The following are constructors for `BaseApiPaymentMethodRequest`.

-   **[BaseApiPaymentMethodRequest(address, id, saveForFuture)](#baseapipaymentmethodrequestaddress-id-saveforfuture)**  


    Constructs a payment method. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### BaseApiPaymentMethodRequest(address, id, saveForFuture)

Constructs a payment method. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global BaseApiPaymentMethodRequest(commercepayments.AddressRequest address, String id, Boolean saveForFuture)`



#### Parameters

-   **_address_**:

    Type: [commercepayments.AddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/addressrequest/apex-class-commercepayments-addressrequest.md#addressrequest-class)

    Sends

    data related on address request to a gateway adapter during a service call.

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_saveForFuture_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether Salesforce saves the payment method for future use.


## BaseApiPaymentMethodRequest Properties

The following are properties for `BaseApiPaymentMethodRequest`.

-   **[address](#address)**  


    The payment method’s address.

-   **[id](#id)**  


    ID of the payment method request.

-   **[idType](#idtype)**  


    ID of the payment method type.

-   **[saveForFuture](#saveforfuture)**  


    Indicates whether the payment method is saved as a record in Salesforce for future use.


### address

The payment method’s address.

#### Signature

`global commercepayments.AddressRequest address {get; set;}`



#### Property Value

Type: [AddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/addressrequest/apex-class-commercepayments-addressrequest.md#addressrequest-class)

### id

ID of the payment method request.

#### Signature

`global String id {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `idType`

ID of the payment method type.

#### Signature

`public commercepayments.PaymentMethodIdType idType {get; set;}`



#### Property Value

Type: commercepayments.[PaymentMethodIdType](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethodidtype/apex-enum-commercepayments-paymentmethodidtype.md)

### saveForFuture

Indicates whether the payment method is saved as a record in Salesforce for future use.

#### Signature

`global Boolean saveForFuture {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## BaseApiPaymentMethodRequest Methods

The following are methods for `BaseApiPaymentMethodRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `BaseApiPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `BaseApiPaymentMethodRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `BaseApiPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `BaseApiPaymentMethodRequest` by determining the uniqueness of the external object records in a list.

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

