---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d442f6203ad2837626c926d33652b7cff42a16a453ebc874d2da07b0b15e71e6
title: TaxAddressesRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxaddressesrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a2d54ad5c13ee8e7ecb24c6bcb096bd6ab076780b8c1cf3cc7d5ae4242d2b5c
products:
  - Salesforce Platform
---

# TaxAddressesRequest Class

Contains methods to get and set tax address values.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[TaxAddressesRequest Constructors](#taxaddressesrequest-constructors)**  


    Learn more about the available constructors with the `TaxAddressesRequest` class.

-   **[TaxAddressesRequest Properties](#taxaddressesrequest-properties)**  


    Learn more about the available properties with the `TaxAddressesRequest` class.

-   **[TaxAddressesRequest Methods](#taxaddressesrequest-methods)**  


    Learn more about the available methods with the `TaxAddressesRequest` class.


## TaxAddressesRequest Constructors

Learn more about the available constructors with the `TaxAddressesRequest` class.

The `TaxAddressesRequest` class includes these constructors.

-   **[TaxAddressesRequest(shipFrom, shipTo, soldTo, billTo, taxEngineAddress)](#taxaddressesrequestshipfrom-shipto-soldto-billto-taxengineaddress)**  


    Constructor for defining addresses for the tax addresses request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxAddressesRequest(shipFrom, shipTo, soldTo, billTo, taxEngineAddress)`

Constructor for defining addresses for the tax addresses request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxAddressesRequest(commercetax.TaxAddressRequest shipFrom, commercetax.TaxAddressRequest shipTo, commercetax.TaxAddressRequest soldTo, commercetax.TaxAddressRequest billTo, commercetax.TaxAddressRequest taxEngineAddress)`



#### Parameters

-   **_shipFrom_**: [TaxAddressRequest](#taxaddressesrequest-class) The address where a line item was shipped from.
-   **_shipTo_**: [TaxAddressRequest](#taxaddressesrequest-class) The address where a line item is shipped to.
-   **_soldTo_**: [TaxAddressRequest](#taxaddressesrequest-class) The address of the line item's buyer.
-   **_billTo_**: [TaxAddressRequest](#taxaddressesrequest-class) The person or group who was billed for the line item.
-   **_taxEngineAddress_**: [TaxAddressRequest](#taxaddressesrequest-class) The address that the tax engine uses to calculate tax.

## TaxAddressesRequest Properties

Learn more about the available properties with the `TaxAddressesRequest` class.

The `TaxAddressesRequest` class includes these properties.

-   **[billTo](#billto)**  


    The Bill To address for a line item.

-   **[shipFrom](#shipfrom)**  


    The Ship From address for a line item.

-   **[shipTo](#shipto)**  


    The Ship To address for a line item.

-   **[soldTo](#soldto)**  


    The Sold To address for a line item.

-   **[taxEngineAddress](#taxengineaddress)**  


    The Tax Engine Address for a line item.


### `billTo`

The Bill To address for a line item.

#### Signature

`global commercetax.TaxAddressRequest billTo {get; set;}`



#### Property Value

[TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `shipFrom`

The Ship From address for a line item.

#### Signature

`global commercetax.TaxAddressRequest shipFrom {get; set;}`



#### Property Value

[TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `shipTo`

The Ship To address for a line item.

#### Signature

`public commercetax.TaxAddressRequest shipTo {get; set;}`



#### Property Value

[TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `soldTo`

The Sold To address for a line item.

#### Signature

`global commercetax.TaxAddressRequest soldTo {get; set;}`



#### Property Value

[TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `taxEngineAddress`

The Tax Engine Address for a line item.

#### Signature

`global commercetax.TaxAddressRequest taxEngineAddress {get; set;}`



#### Property Value

[TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

## TaxAddressesRequest Methods

Learn more about the available methods with the `TaxAddressesRequest` class.

The `TaxAddressesRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `TaxAddressesRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxAddressesRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `TaxAddressesRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxAddressesRequest` by determining the uniqueness of the external object records in a list.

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

