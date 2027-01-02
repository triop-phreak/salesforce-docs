---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09ddcaa3f4d8c8c67e673ecee7402ef894d604c0b8ec3754dcfee3fd69d20bd7
title: AddressRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/addressrequest/apex-class-commercepayments-addressrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-addressrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42ea06418f9f8ec3ffb628b03de97019ae630c596cd5451ca9912ce5ffcaee0e
products:
  - Salesforce Platform
---

# AddressRequest Class

Contains address request data that is sent to a gateway adapter during a service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Contains information about the payment method’s address. Use this information in authorization, sale, and tokenization requests. The payment gateway adapter uses information in an AddressRequest object to construct a JSON request to send to the payment gateway.

The constructor of this class takes no arguments. For example:

`CommercePayments.AddressRequest adr = new CommercePayments.AddressRequest();`

-   **[AddressRequest Constructors](#addressrequest-constructors)**  

-   **[AddressRequest Properties](#addressrequest-properties)**  

-   **[AddressRequest Methods](#addressrequest-methods)**  


## AddressRequest Constructors

The following are constructors for `AddressRequest`.

-   **[AddressRequest(street, city, state, country, postalCode)](#addressrequeststreet-city-state-country-postalcode)**  


    Constructs a sample address. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### AddressRequest(street, city, state, country, postalCode)

Constructs a sample address. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global AddressRequest(String street, String city, String state, String country, String postalCode)`



#### Parameters

-   **_street_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Street

    for the payment method's address.

-   **_city_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    City

    for the payment method's address.

-   **_state_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    State

    for the payment method's address.

-   **_country_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Country

    for the payment method's address.

-   **_postalCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Postal code

    for the payment method's address.


## AddressRequest Properties

The following are properties for `AddressRequest`.

-   **[city](#city)**  


    City of the payment method address.

-   **[companyName](#companyname)**  


    Company name of the payment method address.

-   **[country](#country)**  


    Country for the payment method address.

-   **[postalCode](#postalcode)**  


    Postal code for the payment method address.

-   **[state](#state)**  


    State for the payment method address.

-   **[street](#street)**  


    Street for the payment method address.


### city

City of the payment method address.

#### Signature

`global String city {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### companyName

Company name of the payment method address.

#### Signature

`global String companyName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### country

Country for the payment method address.

#### Signature

`global String country {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### postalCode

Postal code for the payment method address.

#### Signature

`global String postalCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### state

State for the payment method address.

#### Signature

`global String state {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### street

Street for the payment method address.

#### Signature

`global String street {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## AddressRequest Methods

The following are methods for `AddressRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `AddressRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `AddressRequest`.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `AddressRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `AddressRequest`.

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

