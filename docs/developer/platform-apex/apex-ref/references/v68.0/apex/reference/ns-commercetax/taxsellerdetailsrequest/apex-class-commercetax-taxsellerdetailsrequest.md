---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 134aceb4af2f4412608af95618902697ef7620cc1ab801e87f0938d143968f94
title: TaxSellerDetailsRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxsellerdetailsrequest/apex-class-commercetax-taxsellerdetailsrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxsellerdetailsrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15a65a72383f5efa851c2838b4d963a1b3fb0bbe69e6f106d5b8a9c69ab2f4fa
products:
  - Salesforce Platform
---

# TaxSellerDetailsRequest Class

Contains tax code details used in the tax calculation request.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[TaxSellerDetailsRequest Constructors](#taxsellerdetailsrequest-constructors)**  


    Learn more about the available constructors with the `TaxSellerDetailsRequest` class.

-   **[TaxSellerDetailsRequest Properties](#taxsellerdetailsrequest-properties)**  


    Learn more about the available properties with the `TaxSellerDetailsRequest` class.

-   **[TaxSellerDetailsRequest Methods](#taxsellerdetailsrequest-methods)**  


    Learn more about the available methods with the `TaxSellerDetailsRequest` class.


## TaxSellerDetailsRequest Constructors

Learn more about the available constructors with the `TaxSellerDetailsRequest` class.

The `TaxSellerDetailsRequest` class includes these constructors.

-   **[TaxSellerDetailsRequest(code)](#taxsellerdetailsrequestcode)**  


    Initializes the request for the tax seller details. This constructor is intended for test usage and throws an exception if used outside of the Apex test context


### `TaxSellerDetailsRequest(code)`

Initializes the request for the tax seller details. This constructor is intended for test usage and throws an exception if used outside of the Apex test context

#### Signature

`global TaxSellerDetailsRequest(String code)`



#### Parameters

-   **_code_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Tax code used

    for tax calculation.


## TaxSellerDetailsRequest Properties

Learn more about the available properties with the `TaxSellerDetailsRequest` class.

The `TaxSellerDetailsRequest` class includes these properties.

-   **[code](#code)**  


    Tax code used for tax calculation.


### `code`

Tax code used for tax calculation.

#### Signature

`global String code {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## TaxSellerDetailsRequest Methods

Learn more about the available methods with the `TaxSellerDetailsRequest` class.

The `TaxSellerDetailsRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `TaxSellerDetailsRequest` by determining the equality of the external objects in a list. This method is dynamic and based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxSellerDetailsRequest` by determining the uniqueness of the external objects in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `TaxSellerDetailsRequest` by determining the equality of the external objects in a list. This method is dynamic and based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxSellerDetailsRequest` by determining the uniqueness of the external objects in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a value to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

